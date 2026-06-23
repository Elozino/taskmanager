import SelectUsers from '@/components/inputs/SelectUsers'
import DashboardLayout from '@/components/layouts/DashboardLayout'
import SelectDropDown from '@/components/ui/SelectDropDown'
import { PRIORITY_DATA } from '@/data'
import { useCreateTask } from '@/service/hooks/task.service'
import { useState } from 'react'
import { LuTrash2 } from 'react-icons/lu'
import { useLocation, useNavigate } from 'react-router-dom'

const CreateTask = () => {
  const location = useLocation()
  const { taskId } = location.state || {}
  const navigate = useNavigate()

  //state
  const [taskData, setTaskData] = useState({
    title: "",
    description: "",
    priority: "Low",
    dueDate: null,
    assignedTo: []
  })

  const [currentTask, setCurrentTask] = useState(null)

  const [openDeleteAlert, setOpenDeleteAlert] = useState(false)

  const handleValueChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setTaskData((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  const clearData = () => {
    setTaskData({
      title: "",
      description: "",
      priority: "Low",
      dueDate: null
    })
  }

  const { mutateAsync, isPending, isError } = useCreateTask()
  return (
    <DashboardLayout activeMenu='Create Task'>
      <div className='mt-5'>
        <div className='grid grid-cols-1 md:grid-cols-4 mt-4'>
          <div className='form-card col-span-3'>
            <div className='flex item-center justify-between'>
              <h2 className='text-xl md:text-xl font-medium'>
                {taskId ? "Update Task" : "Create Task"}
              </h2>
              {taskId && (
                <button
                  className='flex items-center gap-1.5 text-[13px] font-medium text-rose-500 bg-rose-50 rounded px-2 py-1 border border-rose-100 hover:border-rose-300 cursor-pointer'
                  onClick={() => setOpenDeleteAlert(true)}
                >
                  <LuTrash2 className="text-base" />
                  Delete Task
                </button>
              )}
            </div>
            <div className='mt-4'>
              <label htmlFor='title' className="text-xs font-medium">Task Title</label>
              <input
                type="text"
                name="title"
                placeholder='Create APP UI'
                value={taskData?.title}
                onChange={(e) => handleValueChange(e)}
                className='form-input'
              />
            </div>

            <div className='mt-4'>
              <label htmlFor='description' className="text-xs font-medium text-slate-600">Description</label>
              <textarea
                name="description"
                rows={4}
                placeholder='Describe Task'
                value={taskData?.description}
                onChange={(e) => handleValueChange(e)}
                className='form-input resize-none'
                draggable={false}
              />
            </div>

            <div className="grid grid-cols-2 xs:grid-cols-1 gap-4 mt-2">
              <div className=''>
                <label htmlFor="priority" className="text-xs font-medium text-slate-600">Priority</label>
                <SelectDropDown
                  options={PRIORITY_DATA}
                  name="priority"
                  placeholder="Select Priority"
                  value={taskData?.priority}
                  onChange={(e) => handleValueChange(e)}
                />
              </div>
              <div>
                <label htmlFor="dueDate" className="text-xs font-medium text-slate-600">Due Date</label>
                <input
                  type="date"
                  name="dueDate"
                  placeholder="Due Date"
                  value={taskData?.dueDate ?? ''}
                  onChange={(e) => handleValueChange(e)}
                  className='form-input'
                />
              </div>
            </div>

            <div className='col-span-12 md:col-span-3 mt-4'>
              <label htmlFor="" className='text-xs font-medium text-slate-600'>Assign To</label>
              <SelectUsers
                selectedUsers={taskData?.assignedTo}
                setSelectedUsers={(user) => setTaskData((prev) => ({ ...prev, assignedTo: user }))}
              />
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default CreateTask