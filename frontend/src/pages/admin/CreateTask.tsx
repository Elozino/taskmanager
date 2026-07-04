import SelectUsers from "@/components/inputs/SelectUsers";
import DashboardLayout from "@/components/layouts/DashboardLayout";
import SelectDropDown from "@/components/ui/SelectDropDown";
import { PRIORITY_DATA } from "@/data";
import {
  useCreateTask,
  useUpdateTask,
  useGetTaskById,
  useDeleteTaskById,
} from "@/service/hooks/task.service";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { LuTrash2 } from "react-icons/lu";
import { useLocation, useNavigate } from "react-router-dom";
import TodoListInput from "@/components/inputs/TodoListInput";
import AttachmentsInput from "@/components/inputs/AttachmentsInput";
import moment from "moment";
import Modal from "@/components/modals/Modal";
import DeleteAlert from "@/components/layouts/DeleteAlert";
import { ErrorState, LoadingState } from "@/components/states/AsyncState";

type TaskFormData = {
  title: string;
  description: string;
  priority: string;
  dueDate: string;
  assignedTo: string[];
  todoChecklist: string[];
  attachments: string[];
};

const CreateTask = () => {
  const location = useLocation();
  const { taskId } = location.state || {};
  const navigate = useNavigate();
  const [openDeleteAlert, setOpenDeleteAlert] = useState(false);

  const {
    register,
    handleSubmit: formSubmit,
    watch,
    setValue,
    reset,
    trigger,
    formState: { errors },
  } = useForm<TaskFormData>({
    defaultValues: {
      title: "",
      description: "",
      priority: "Low",
      dueDate: "",
      assignedTo: [],
      todoChecklist: [],
      attachments: [],
    },
  });

  const { mutateAsync, isPending } = useCreateTask();
  const { mutateAsync: updateTaskAsync, isPending: isUpdatePending } =
    useUpdateTask();
  const { mutateAsync: deleteTaskAsync } =
    useDeleteTaskById(taskId);

  const {
    data: taskData,
    isLoading: isTaskLoading,
    isError: isTaskError,
    error: taskError,
    refetch: refetchTask,
  } = useGetTaskById(taskId);

  useEffect(() => {
    if (taskData) {
      setValue("title", taskData.title);
      setValue("description", taskData.description);
      setValue("priority", taskData.priority);
      setValue(
        "dueDate",
        taskData.dueDate ? moment(taskData?.dueDate).format("YYYY-MM-DD") : "",
      );
      setValue(
        "assignedTo",
        taskData.assignedTo.map((u) => u._id),
      );
      setValue(
        "todoChecklist",
        taskData.todoChecklist.map((t) => t.text),
      );
      setValue("attachments", taskData.attachments ?? []);
    }
  }, [taskData, setValue]);

  const handleSubmit = async (data: TaskFormData) => {
    if (!data.assignedTo.length || !data.todoChecklist.length) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      const payload: Record<string, unknown> = {
        title: data.title,
        description: data.description,
        priority: data.priority,
        assignedTo: data.assignedTo,
        todoChecklist: data.todoChecklist.map((item) => ({ text: item })),
        attachments: data.attachments,
      };
      if (data.dueDate) {
        payload.dueDate = new Date(data.dueDate).toISOString();
      }
      if (taskId) {
        await updateTaskAsync({ taskId, data: payload });
      } else {
        await mutateAsync(payload);
      }
      reset();
      navigate("/admin/tasks");
    } catch (error) {}
  };

  if (taskId && isTaskLoading) {
    return (
      <DashboardLayout activeMenu="Create Task">
        <LoadingState
          className="mt-5"
          title="Loading task"
          description="Fetching task details so you can continue editing."
        />
      </DashboardLayout>
    );
  }

  if (taskId && isTaskError) {
    return (
      <DashboardLayout activeMenu="Create Task">
        <ErrorState
          className="mt-5"
          title="Task could not load"
          description={(taskError as any)?.message || "Failed to load task"}
          onAction={() => refetchTask()}
        />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout activeMenu="Create Task">
      <div className="mt-5">
        <div className="grid grid-cols-1 xl:grid-cols-4 mt-4">
          <div className="form-card xl:col-span-3">
            <div className="flex item-center justify-between">
              <div>
                <p className="text-xs font-extrabold uppercase text-primary">Mission builder</p>
                <h2 className="mt-1 text-2xl font-extrabold text-ink dark:text-white">
                  {taskId ? "Update Task" : "Create Task"}
                </h2>
              </div>
              {taskId && (
                <button
                  className="flex items-center gap-1.5 text-[13px] font-bold text-primary bg-primary/10 rounded-lg px-3 py-2 border border-primary/20 hover:border-primary/50 cursor-pointer"
                  onClick={() => setOpenDeleteAlert(true)}
                >
                  <LuTrash2 className="text-base" />
                  Delete Task
                </button>
              )}
            </div>
            <div className="mt-4">
              <label htmlFor="title" className="text-xs font-bold text-ink dark:text-white">
                Task Title
              </label>
              <input
                type="text"
                placeholder="Create APP UI"
                {...register("title", { required: "Title is required" })}
                className="form-input"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="description"
                className="text-xs font-bold text-ink dark:text-white"
              >
                Description
              </label>
              <textarea
                rows={4}
                placeholder="Describe Task"
                {...register("description", {
                  required: "Description is required",
                })}
                className="form-input resize-none"
                draggable={false}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
              <div className="">
                <label
                  htmlFor="priority"
                  className="text-xs font-bold text-ink dark:text-white"
                >
                  Priority
                </label>
                <SelectDropDown
                  options={PRIORITY_DATA}
                  name="priority"
                  placeholder="Select Priority"
                  value={watch("priority")}
                  onChange={(e) => {
                    setValue("priority", e.target.value);
                    trigger("priority");
                  }}
                />
              </div>
              <div>
                <label
                  htmlFor="dueDate"
                  className="text-xs font-bold text-ink dark:text-white"
                >
                  Due Date
                </label>
                <input
                  type="date"
                  placeholder="Due Date"
                  {...register("dueDate", { required: "Due date is required" })}
                  className="form-input"
                />
              </div>
            </div>

            <div className="col-span-12 md:col-span-3 mt-4">
              <label htmlFor="" className="text-xs font-bold text-ink dark:text-white">
                Assign To
              </label>
              <SelectUsers
                selectedUsers={watch("assignedTo")}
                setSelectedUsers={(value) => {
                  setValue("assignedTo", value);
                  trigger("assignedTo");
                }}
              />
            </div>

            <div className="mt-3">
              <label className="text-xs font-bold text-ink dark:text-white">
                TODO Checklist
              </label>
              <TodoListInput
                todoChecklist={watch("todoChecklist")}
                setTodoChecklist={(value) => {
                  setValue("todoChecklist", value);
                  trigger("todoChecklist");
                }}
              />
            </div>

            <div className="mt-3">
              <label className="text-xs font-bold text-ink dark:text-white">
                Add Attachments
              </label>
              <AttachmentsInput
                attachments={watch("attachments")}
                setAttachments={(value) => {
                  setValue("attachments", value);
                  trigger("attachments");
                }}
              />
            </div>

            {errors && (
              <p className="text-red-500 text-xs font-medium mt-5">
                {Object.values(errors).find(Boolean)?.message}
              </p>
            )}

            <div className="flex justify-end mt-7">
              <button
                onClick={formSubmit(handleSubmit)}
                disabled={isPending || isUpdatePending}
                className="add-btn"
              >
                {isPending || isUpdatePending
                  ? "SAVING..."
                  : taskId
                    ? "UPDATE TASK"
                    : "CREATE TASK"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <Modal
        isOpen={openDeleteAlert}
        onClose={() => setOpenDeleteAlert(false)}
        title="Delete Task"
      >
        <DeleteAlert
          content="Are you sure you want to delete this task?"
          onDelete={() => deleteTaskAsync(taskId)}
        />
      </Modal>
    </DashboardLayout>
  );
};

export default CreateTask;
