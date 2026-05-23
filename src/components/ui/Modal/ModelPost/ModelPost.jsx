'use client'

import { useEffect, useRef } from 'react';
import styles from './modelPost.module.css'

export default function ModalPost({ isOpen, onClose, title, children }) {
    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (isOpen) { 
            dialog.showModal();
        } else {
            dialog.close();
        }
    }, [isOpen]);

    return (
        <dialog 
            ref={dialogRef} 
            className={styles.backdrop}
            onClose={onClose}
        >
            <div className={styles.header}>
                <h3>{title}</h3>
                <button className={styles.closeButton} onClick={onClose}>
                    &times;
                </button>
            </div>
            
            <div className={styles.content}>
                {children}
            </div>
        </dialog>
    );
}