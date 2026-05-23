'use client'

import { startTransition, useActionState, useEffect, useOptimistic, useState } from 'react';
import ButtonPrimary from '@/components/ui/Button/ButtonPrimary'
import styles from './post.module.css'
import ModalPost from '@/components/ui/Modal/ModelPost/ModelPost'
import InputLabel from '@/components/ui/Input/InputLabel';
import { createPost } from '@/actions/post/createPost';
import CardPost from '../CardPost/CardPost';

export default function PostClient({ posts }) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [state, formAction, isPending] = useActionState(createPost, null);
    const [shwoMessage, setShowMessage] = useState(false);
    
    const [postsOptimist, addPostOptimist] = useOptimistic(
        posts || [],
        (stateActual, newPost) => {
            // Se por algum motivo o estado atual não for um array, transforma em um array limpo
            const validList = Array.isArray(stateActual) ? stateActual : [];
            return [newPost, ...validList];
        }
    );

    useEffect(() => {
        if (state?.message) {
            setShowMessage(true);

            const timer = setTimeout(() => {
                setShowMessage(false);
            }, 4000);

            return () => clearTimeout(timer);
        }

        if (state?.success) {
            setIsModalOpen(false);
        }
    }, [state]);

    const handleFormSubmit = async (formData) => {
        const title = formData.get("title");
        const description = formData.get("description");

        const postTmp = {
            id: Math.random().toString(),
            title: title,
            description: description,
            coverUrl: "/posts/default.png",
            createdAt: new Date().toISOString(),
            user: {
                name: 'Author'
            }
        }

        startTransition(async () => {
            addPostOptimist(postTmp);
            await formAction(formData);
        })
    }

    return (
        <div className={styles.post}>
            <div className={styles.topPost}>
                <h1>Post</h1>
                <ButtonPrimary type="button" classType="success" onClick={() => setIsModalOpen(true)}>Criar Post</ButtonPrimary>
            </div>

            <ModalPost
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Novo Post"
            >
                {shwoMessage && state?.message && (
                    <div className={styles.message}>
                        {state.message}
                    </div>
                )}
                <form action={handleFormSubmit}>
                    <InputLabel label="Capa" type="file" name="image" id="image" />
                    <InputLabel label="Título" type="text" name="title" id="title" />
                    <InputLabel label="Descrição" type="text" name="description" id="description" />

                    <div className={styles.buttonsModal}>
                        <ButtonPrimary type="button" onClick={() => setIsModalOpen(false)}>Cancelar</ButtonPrimary>
                        <ButtonPrimary type="submit" classType="success">Salvar</ButtonPrimary>
                    </div>
                </form>
            </ModalPost>

            
            
            <div className="posts">
                {postsOptimist?.map((post) => (
                    <CardPost key={post.id} post={post}/>
                ))}
            </div>
        </div>
    )

}