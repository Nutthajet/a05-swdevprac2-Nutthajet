import Image from 'next/image';
import InteractiveCard from './InteractiveCard';

export default function Card({venueName, imgSrc}:{venueName:string, imgSrc:string}){
    return (
        <InteractiveCard>
            <div className='w-full h-[70%] relative rounded-t-lg '>
                <Image 
                    src={imgSrc}
                    alt='Product Picture'
                    fill={true}
                    className='object-cover rounded-t-lg'
                />
            </div>

            <div className='text-xl font-semibold text-cyan-800 font-sans'>
                {venueName}
            </div>
        </InteractiveCard>
    );
}