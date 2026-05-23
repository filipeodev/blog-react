import { jwtVerify } from "jose";
import { ProxyConfig , NextResponse, NextRequest } from "next/server";
import db from "prisma/db";

const publicRoutes = [
    {path: '/sign-in', whenAuthenticated: 'redirect'},
    {path: '/register', whenAuthenticated: 'redirect'},
    {path: '/about', whenAuthenticated: 'next'},
] as const;

const REDIRECT_WHEN_NOT_AUTHENTICATED_ROUTE = '/sign-in';

export default async function proxy(req: NextRequest) {
    const path = req.nextUrl.pathname;
    const publicRoute = publicRoutes.find(route => route.path == path);
    const authToken = req.cookies.get('token')?.value;

    let isTokenValid = false;

    if (authToken) {
        try {
            const secret = new TextEncoder().encode(process.env.JWT_SECRET);
            
            const session = await db.session.findUnique({where: { token: authToken }});

            if (!session || !session.expiresAt || session.expiresAt < new Date()) {
                if (session && session.isValid) {
                    await db.session.update({where: { id: session.id }, data: { isValid: false }});
                }
                isTokenValid = false;
                const redirectUrl = req.nextUrl.clone();
                redirectUrl.pathname = '/sign-in';
                const response = NextResponse.redirect(redirectUrl);

                response.cookies.delete('token');

                return response;
            }

            await jwtVerify(authToken, secret);
            isTokenValid = true;
        } catch (error) {
            isTokenValid = false;

            try {
                await db.session.update({where: { token: authToken }, data: { isValid: false }});
            } catch(dbError) {
                console.log("Erro ao invalidar token no banco", dbError)
            }
        }
    }

    if (!isTokenValid && publicRoute) {
        return NextResponse.next()
    }
    
    if (!isTokenValid && !publicRoute) {
        const redirectUrl = req.nextUrl.clone()

        redirectUrl.pathname = REDIRECT_WHEN_NOT_AUTHENTICATED_ROUTE

        return NextResponse.redirect(redirectUrl)
    }

    if (isTokenValid && publicRoute &&  publicRoute.whenAuthenticated == 'redirect') {
        const redirectUrl = req.nextUrl.clone()

        redirectUrl.pathname = '/'

        return NextResponse.redirect(redirectUrl)
    }

    if (isTokenValid && !publicRoute) {
        // TODO verificar se o jwt está expirado
        // se sim remover o cookie e redirecionar o usuário para o login
        
        return NextResponse.next()
    }

    return NextResponse.next()
}

export const config: ProxyConfig  = {
    matcher: [
        '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.*\\..*).*)',
    ]
}