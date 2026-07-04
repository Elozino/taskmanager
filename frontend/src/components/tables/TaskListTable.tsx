import { TASK_PRIORITY, TASK_STATUS } from '@/types/enum';
import moment from 'moment';
import { GetDashboardDataResponseDTO } from '../../service/hooks/task.service';


interface TaskListTableProps {
  tableData: GetDashboardDataResponseDTO['recentTasks'];
}
const TaskListTable = ({ tableData }: TaskListTableProps) => {
  return (
    <div className='overflow-x-auto p-0 rounded-lg mt-3 border border-black/5 dark:border-white/10'>
      <table className="min-w-full">
        <thead className='bg-ink/[0.03] dark:bg-white/[0.04]'>
          <tr className="text-left">
            <th className="py-3 px-4 text-ink/70 font-extrabold text-sm dark:text-white/70">Name</th>
            <th className="py-3 px-4 text-ink/70 font-extrabold text-sm dark:text-white/70">Status</th>
            <th className="py-3 px-4 text-ink/70 font-extrabold text-sm dark:text-white/70">Priority</th>
            <th className="py-3 px-4 text-ink/70 font-extrabold text-sm hidden md:table-cell dark:text-white/70">Created On</th>
          </tr>
        </thead>
        <tbody>
          {tableData.map((task) => (
            <tr key={task?._id} className="border-t border-black/5 hover:bg-primary/[0.03] transition dark:border-white/10 dark:hover:bg-primary/10">
              <td className="p-4 text-ink text-sm font-semibold line-clamp-1 overflow-hidden dark:text-white">{task.title}</td>
              <td className='p-4'>
                <span className={`px-2 py-1 text-xs font-bold rounded-full inline-block ${getStatusBadgeColor(task.status)}`}>{task.status}</span>
              </td>
              <td className='p-4'>
                <span className={`px-2 py-1 text-xs font-bold rounded-full inline-block ${getPriorityBadgeColor(task.priority)}`}>{task.priority}</span>
              </td>
              <td className='p-4 text-ink/65 text-sm font-medium text-nowrap hidden md:table-cell dark:text-white/60'>
                {task.createdAt ? moment(task.createdAt).format('Do, MMM YYYY') : 'N/A'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TaskListTable

const getStatusBadgeColor = (status: TASK_STATUS) => {
  switch (status) {
    case TASK_STATUS.PENDING:
      return 'bg-goldflare/10 text-goldflare border border-goldflare/20';
    case TASK_STATUS.IN_PROGRESS:
      return 'bg-tealcore/10 text-tealcore border border-tealcore/20';
    case TASK_STATUS.COMPLETED:
      return 'bg-success/10 text-success border border-success/20';
    default:
      return 'bg-gray-100 text-gray-500 border border-gray-200';
  }
};

const getPriorityBadgeColor = (priority: TASK_PRIORITY) => {
  switch (priority) {
    case TASK_PRIORITY.HIGH:
      return 'bg-primary/10 text-primary border border-primary/20';
    case TASK_PRIORITY.MEDIUM:
      return 'bg-goldflare/10 text-goldflare border border-goldflare/20';
    case TASK_PRIORITY.LOW:
      return 'bg-tealcore/10 text-tealcore border border-tealcore/20';
    default:
      return 'bg-gray-100 text-gray-500 border border-gray-200';
  }
}
