import CardPost from '@/components/features/blog/CardPost/CardPost';
import styles from './feed.module.css'
import db from 'prisma/db';

export default async function Dashboard() {
    const posts = await db.post.findMany({
        orderBy: { createdAt: 'desc' },
        include: { user: true }
    })
    return (
        <div>
            <h1>Feed</h1>
            <div className="posts">
                {posts?.map((post) => (
                    <CardPost key={post.id} post={post} />
                ))}
            </div>
        </div>
    )
}