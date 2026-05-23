import PostDetail from "@/components/features/blog/PostDetail/PostDetail";
import { getSessionUser } from "@/lib/auth";
import db from "prisma/db";

export default async function PostDetailPage({ searchParams }) {
    const user = await getSessionUser();
    if (!user) redirect("/sign-in");

    const params = await searchParams;
    const postId = params?.id;
    
    const postDetail = await db.post.findUnique({
        where: { id: postId },
        include: {
            user: true
        }
    })

    return <PostDetail postDetail={postDetail} />
}