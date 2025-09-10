import InfoCard from '@/components/cards/InfoCard'
import DashboardLayout from '@/components/layouts/DashboardLayout'
import { useAuthContext } from '@/context/AuthContext'
import { addThousandsSeparator } from '@/utils/helper'
import moment from 'moment'

const Dashboard = () => {
  const { user } = useAuthContext()
  return (
    <DashboardLayout activeMenu='Dashboard'>
      <div className="card my-5">
        <div>
          <div className="col-span-3">
            <h2 className="text-xl md:text-2xl">Good Morning! {user?.name}</h2>
            <div className="text-xs md:text-sm text-gray-400 mt-1 5">
              {moment().format('dddd, MMMM Do YYYY')}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mt-5">
          {/* Info Cards */}
          <InfoCard
            //  icon={<IoMdCard />}
            label={'Total Tasks'}
            value={addThousandsSeparator(0)}
            color={'bg-primary'}
          />
          <InfoCard
            //  icon={<IoMdCard />}
            label={'Pending Tasks'}
            value={addThousandsSeparator(0)}
            color={'bg-violet-500'}
          />
          <InfoCard
            //  icon={<IoMdCard />}
            label={'In Progress Tasks'}
            value={addThousandsSeparator(0)}
            color={'bg-cyan-500'}
          />
          <InfoCard
            //  icon={<IoMdCard />}
            label={'Completed Tasks'}
            value={addThousandsSeparator(0)}
            color={'bg-lime-500'}
          />
        </div>
      </div>
    </DashboardLayout>
  )
}

export default Dashboard