'use client';

import * as Dialog from '@radix-ui/react-dialog';
import { Copy, Facebook, Link2, Linkedin, Send, Share2, Twitter } from 'lucide-react';
import { useMemo } from 'react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';

interface ShareSheetProps {
    url: string; // relative or absolute
    title: string;
    className?: string;
}

export default function ShareSheet({ url, title, className }: ShareSheetProps) {
    const absoluteUrl = useMemo(() => {
        if (typeof window === 'undefined') return url;
        try {
            const isAbsolute = /^https?:\/\//i.test(url);
            return isAbsolute ? url : `${window.location.origin}${url.startsWith('/') ? url : `/${url}`}`;
        } catch {
            return url;
        }
    }, [url]);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(absoluteUrl);
            toast.success('لینک کپی شد');
        } catch (e) {
            toast.error('کپی لینک ناموفق بود');
        }
    };

    const iconButton =
        'inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm hover:bg-accent transition';

    return (
        <Dialog.Root>
            <Dialog.Trigger asChild>
                <Button size='icon' variant='secondary' className={className} aria-label='share'>
                    <Share2 className='size-4' />
                </Button>
            </Dialog.Trigger>
            <Dialog.Portal>
                <Dialog.Overlay className='fixed inset-0 z-50 bg-black/50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0' />
                <Dialog.Content className='fixed left-1/2 top-1/2 z-50 w-[92vw] max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-xl border bg-background p-4 shadow-lg focus:outline-hidden'>
                    <Dialog.Title className='mb-2 text-base font-semibold'>اشتراک گذاری</Dialog.Title>
                    <Dialog.Description className='mb-4 text-sm text-muted-foreground'>
                        {title}
                    </Dialog.Description>
                    <div className='grid grid-cols-2 gap-2'>
                        <button onClick={handleCopy} className={iconButton}>
                            <Copy className='size-4' />
                            <span>کپی لینک</span>
                        </button>
                        <a
                            href={`https://t.me/share/url?url=${encodeURIComponent(
                                absoluteUrl
                            )}&text=${encodeURIComponent(title)}`}
                            target='_blank'
                            rel='noopener noreferrer'
                            className={iconButton}>
                            <Send className='size-4' />
                            <span>تلگرام</span>
                        </a>
                        <a
                            href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
                                absoluteUrl
                            )}&text=${encodeURIComponent(title)}`}
                            target='_blank'
                            rel='noopener noreferrer'
                            className={iconButton}>
                            <Twitter className='size-4' />
                            <span>X/Twitter</span>
                        </a>
                        <a
                            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                                absoluteUrl
                            )}`}
                            target='_blank'
                            rel='noopener noreferrer'
                            className={iconButton}>
                            <Facebook className='size-4' />
                            <span>Facebook</span>
                        </a>
                        <a
                            href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(
                                absoluteUrl
                            )}&title=${encodeURIComponent(title)}`}
                            target='_blank'
                            rel='noopener noreferrer'
                            className={iconButton}>
                            <Linkedin className='size-4' />
                            <span>LinkedIn</span>
                        </a>
                        <a
                            href={absoluteUrl}
                            target='_blank'
                            rel='noopener noreferrer'
                            className={iconButton}>
                            <Link2 className='size-4' />
                            <span>باز کردن لینک</span>
                        </a>
                    </div>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
}
