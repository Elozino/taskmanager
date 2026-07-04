export default function AvatarGroup({ avatars, maxVisible = 3 }: { avatars: string[]; maxVisible: number }) {
  return (
    <div className='flex items-center'>
      {avatars.slice(0, maxVisible).map((avatar, index) => (
        <img key={index} src={avatar} alt={`avatar-${index}`} className='size-9 object-cover rounded-full border-2 border-white -ml-3 first:ml-0' />
      ))}
      {avatars.length > maxVisible && <span className='size-9 flex items-center justify-center bg-primary/10 text-sm font-extrabold text-primary rounded-full border-2 border-white -ml-3'>+{avatars.length - maxVisible}</span>}
    </div>
  );
}
