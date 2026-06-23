import { useGetAllUsers } from '@/service/hooks/user.service';
import React, { useEffect, useState } from 'react';
import { LuUsers } from 'react-icons/lu';
import Modal from '../modals/Modal';
import AvatarGroup from '../avatar/AvatarGroup';

type SelectUsersProps = {
  selectedUsers: string[];
  setSelectedUsers: (value: string[]) => void
}

const SelectUsers: React.FC<SelectUsersProps> = ({ selectedUsers, setSelectedUsers }) => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [tempSelectedUsers, setTempSelectedUsers] = useState<string[]>([])

  const { data: allUsers, isPending: isGettingUsers } = useGetAllUsers()


  const handleOpenModal = () => {
    setIsModalOpen(true)
  }

  const toggleUserSelection = (userId: string) => {
    if (tempSelectedUsers.includes(userId)) {
      setTempSelectedUsers(tempSelectedUsers.filter(id => id !== userId))
    } else {
      setTempSelectedUsers([...tempSelectedUsers, userId])
    }
  }

  const handleAssign = () => {
    setSelectedUsers(tempSelectedUsers)
    setIsModalOpen(false)
  }

  const selectedUserAvatars = allUsers?.filter(user => selectedUsers?.includes(user?._id))
    .map(user => user.profileImageUrl)


  useEffect(() => {
    if (selectedUsers.length === 0) {
      setTempSelectedUsers([])
    }
  }, [selectedUsers.length])

  return (
    <div className='space-y-4 mt-2'>
      {selectedUserAvatars?.length === 0 && (
        <button className='card-btn' onClick={() => setIsModalOpen(true)}>
          <LuUsers className='text-sm' /> Add Members
        </button>
      )}

      {!!selectedUserAvatars && selectedUserAvatars?.length > 0 && (
          <div className='cursor-pointer' onClick={() => setIsModalOpen(true)}>
           <AvatarGroup avatars={selectedUserAvatars} maxVisible={3} />
          </div>
        )
      }

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Select Users">
        <div className='space-y-4 h-[60vh] overflow-y-auto'>
          {allUsers?.map(user => (
            <div
              key={user?._id}
              className='flex items-center gap-4 p-3 border-b border-gray-200'
            >
              <img
                src={user?.profileImageUrl}
                alt={user?.name}
                className='w-10 h-10 rounded-full object-cover'
              />
              <div className="flex-1">
                <p className="font-medium text-gray-800">{user?.name}</p>
                <p className="text-[13px] text-gray-500 tracking-wide">{user?.email}</p>
              </div>
              <div>
                <label htmlFor="selectedUsers"></label>
                <input
                  type="checkbox"
                  name="selectedUsers"
                  placeholder=''
                  checked={tempSelectedUsers.includes(user?._id)}
                  onChange={() => toggleUserSelection(user?._id)}
                  className='w-4 h-4 text-primary bg-gray-100 border-gray-300 rounded-full outline-none self-center accent-blue-500'
                />
              </div>
            </div>
          ))}
        </div>
        <div className='flex justify-end gap-4 pt-4'>
          <button className='card-btn' onClick={()=> setIsModalOpen(false)}>CANCEL</button>
          <button className='card-btn-fill' onClick={handleAssign}>DONE</button>
        </div>
      </Modal>
    </div>
  )
}

export default SelectUsers
