import PostClient from "@/components/features/blog/PostClient/PostClient";
import { getSessionUser } from "@/lib/auth";
import db from "prisma/db";

export const dynamic = "force-dynamic";

export default async function PostPage() {
    const user = await getSessionUser();
    if (!user) redirect("/sign-in");
    console.log(user)

    const postDb = await db.post.findMany({
        where: {userId: user.userId },
        orderBy: { createdAt: "desc" },
        include: {
            user: true
        }
    });

    return <PostClient posts={postDb} />
}