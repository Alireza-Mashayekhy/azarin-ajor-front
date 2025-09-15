import Image from 'next/image';
import { useTranslations } from 'next-intl';

import { Blog_type } from '@/types/blog';

import { Button } from '../ui/button';

export default function BlogCard({ blog }: { blog: Blog_type }) {
    const t = useTranslations('blog');

    return (
        <div className='rounded-xl shadow overflow-hidden'>
            <div className='relative aspect-video'>
                <Image src={blog.image} alt={blog.title} fill className='object-cover' />
            </div>
            <div className='p-4 flex flex-col gap-2'>
                <h3 className='text-xl font-bold'>{blog.title}</h3>
                <p>{blog.description}</p>
                <div className='flex justify-end'>
                    <Button variant='link'>{t('read_more')}</Button>
                </div>
            </div>
        </div>
    );
}
