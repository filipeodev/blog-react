'use client'

import Image from 'next/image';
import styles from './cardPost.module.css';
import LinkAside from '@/components/ui/LinkAside/LinkAside';

export default function CardPost({ post }) {
    const dataFormatada = new Intl.DateTimeFormat('pt-BR', {
        dateStyle: 'short', // Exibe: 23/05/2026
        timeStyle: 'short'  // Exibe: 13:52
    }).format(new Date(post.createdAt));


    return (
        <div className={styles.contentCard}>
            <div className={styles.card}>
                <div>
                    <figure className={styles.figure} style={{ height: 300}}>
                        <Image className={styles.figureImage} src={post.coverUrl} fill title="Post" alt="Post" />
                    </figure>
                </div>
                <div className={styles.detailCard}>
                    <LinkAside href={`/post-detail?id=${post.id}`} style={false}>
                        <div>
                            <h2 className={styles.title}>{ post.title }</h2>
                            <p className={styles.description}>{ post.description }</p>
                        </div>
                    </LinkAside>
                    <div className={styles.infoCard}>
                        <h6 className={styles.author}><strong>Autor:</strong> { post.user.name }</h6>
                        <h6 className={styles.data}><strong>Data:</strong> { dataFormatada }</h6>
                    </div>

                    <div className={styles.commentCard}>
                        <h4>Comentários</h4>
                    </div>
                </div>
            </div>
        </div>
    )


}