'use server'

import { jwtVerify } from "jose";
import { cookies } from "next/headers";
import path from "path";
import fs from "fs/promises";
import db from "prisma/db";
import { revalidatePath } from "next/cache";
import { logout } from "../auth/logout";

export async function createPost(prevState: any, formData: FormData) {
    const title = formData.get('title') as string;
    const description = formData.get('description') as string;
    const imageFile= formData.get('image') as File | null;

    if (!title || !description || !imageFile || imageFile.size === 0) {
        return { success: false, message: "Por favor, preencha todos os campos e envie uma imagem" };
    }

    try {
        // 2. Descobre quem é o usuário logado lendo e validando o JWT do cookie
        const cookieStore = await cookies();
        const token = cookieStore.get("token")?.value;

        if (!token) {
            await logout();
            return { success: false, message: "Sessão expirada. Faça login novamente." };
        }

        const secreat = new TextEncoder().encode(process.env.JWT_SECRET);
        const { payload } = await jwtVerify(token, secreat);
        
        const userId = payload.userId as string;
        
        // 3. Processa e Salva o Arquivo de Imagem na pasta 'public/uploads'
        const bytes = await imageFile.arrayBuffer();
        const buffer = Buffer.from(bytes);

        // Define um nome único para o arquivo para evitar que imagens com o mesmo nome se sobrescrevam
        const fileExtension = path.extname(imageFile.name);
        const uniqueFileName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}${fileExtension}`;

        // Caminho físico onde o arquivo será gravado no servidor
        const uploadDir = path.join(process.cwd(), "public", "posts");
        const filePath = path.join(uploadDir, uniqueFileName);

        // Garante que a pasta 'public/uploads' existe, se não existir, ela é criada
        await fs.mkdir(uploadDir, { recursive: true });

        // Grava o arquivo no disco
        await fs.writeFile(filePath, buffer)

        // Caminho relativo que será salvo no banco de dados e lido pela tag <img src="..." />
        const coverUrl = `/posts/${uniqueFileName}`;

        await db.post.create({
            data: {
                title,
                description,
                coverUrl,
                userId
            }
        });

        revalidatePath("/");
        revalidatePath("/post");

        return { success: true, message: false };
        
    } catch (error) {
        console.log(error)
        return { success: false, message: "Erro interno ao salvar post." }
    }
}