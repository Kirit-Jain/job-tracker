import { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { FaTrash } from 'react-icons/fa';
import { fetchJobs, updateJobStatus, deleteJob } from '../services/api';


const Dashboard = () => {
    const [jobs, setJobs] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        const getJobs = async () => {
            try {
                const { data } = await fetchJobs();
                setJobs(data);
            }
            catch (error) {
                console.log("Error: ", error);
            }
        };
        
        getJobs();
    }, []);

    const filteredJobs = jobs.filter(job =>
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.position.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const statuses = ['To Apply', 'Applied', 'Interviewing', 'Offer', 'Rejected'];

    const onDragEnd = async (result) => {
      const {  source, destination, draggableId } = result;

      if(!destination) return;

      if(source.droppableId === destination.droppableId) return;

      const newStatus = destination.droppableId;

      const updatedJobs = jobs.map(job =>
        job._id === draggableId ? { ...job, status: newStatus }: job
      );

      setJobs(updatedJobs);

      try {
        await updateJobStatus(draggableId, newStatus);
        console.log(`moved job ${draggableId} to ${newStatus}`);
      }
      catch (error)
      {
        console.error("Failed to update status: ", error);
        alert("failed to save move");
      }
    }

    const handleDelete = async (id) => {
      if(window.confirm("Are you sure you want to delete this job?"))
      {
        try
        {
          await deleteJob(id);
          setJobs(jobs.filter(job => job._id !== id));
        }
        catch (error)
        {
          console.log("Error deleting job: ", error);
          alert("Failed to delete job");
        }
      }
    };


    return (
    <DragDropContext onDragEnd={onDragEnd}>
      {/* Main Container: Full height minus navbar (approx 80px) */}
      <div className="container mx-auto px-4 py-8 h-[calc(100vh-80px)] flex flex-col">
        
        {/* HEADER SECTION */}
        <div className="flex justify-between items-center mb-6 shrink-0">
          <h1 className="text-3xl font-bold text-slate-800">Job Dashboard</h1>
          <input 
            type="text"
            placeholder="Search jobs..."
            className="p-2 border border-gray-300 rounded-md w-64 shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* BOARD CONTAINER (Scrollable horizontally on mobile, fixed on desktop) */}
        <div className="flex gap-4 h-full overflow-x-auto md:overflow-hidden pb-2">
          
          {statuses.map((status) => (
            <Droppable key={status} droppableId={status}>
              {(provided, snapshot) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className={`flex-1 min-w-[250px] md:min-w-0 flex flex-col rounded-lg border h-full max-h-full transition-colors ${
                    snapshot.isDraggingOver ? "bg-blue-50 border-blue-300" : "bg-gray-50 border-gray-200"
                  }`}
                >
                  {/* COLUMN HEADER */}
                  <div className="p-3 border-b border-gray-200 flex justify-between items-center bg-gray-100 rounded-t-lg">
                    <h2 className="font-bold text-gray-700 uppercase tracking-wider text-xs">{status}</h2>
                    <span className="bg-white text-gray-600 text-xs font-bold px-2 py-0.5 rounded-full border border-gray-200">
                      {filteredJobs.filter(job => job.status === status).length}
                    </span>
                  </div>

                  {/* COLUMN CONTENT (Scrollable vertically) */}
                  <div className="p-2 space-y-3 overflow-y-auto flex-1 custom-scrollbar">
                    {filteredJobs
                      .filter(job => job.status === status)
                      .map((job, index) => (
                        <Draggable 
                          key={job._id || job.id} 
                          draggableId={job._id || job.id} 
                          index={index}
                        >
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className={`bg-white p-3 rounded shadow-sm border border-gray-100 hover:shadow-md transition group ${
                                snapshot.isDragging ? "rotate-2 shadow-2xl ring-2 ring-blue-400 opacity-90" : ""
                              }`}
                              style={{ ...provided.draggableProps.style }}
                            >
                              {/* CARD CONTENT */}
                              <div className="flex justify-between items-start">
                                <h3 className="font-bold text-slate-800 text-sm group-hover:text-blue-600 truncate w-full">
                                  {job.company}
                                </h3>
                                
                                {/* DELETE BUTTON (Visible on Hover) */}
                                <button 
                                  onClick={() => handleDelete(job._id || job.id)}
                                  className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity p-1 ml-2"
                                  title="Delete Job"
                                >
                                  <FaTrash size={12} />
                                </button>
                              </div>

                              <p className="text-xs text-gray-500 truncate">{job.position}</p>
                              <p className="text-[10px] text-gray-400 mt-2">
                                {new Date(job.createdAt).toLocaleDateString()}
                              </p>
                            </div>
                          )}
                        </Draggable>
                      ))}
                    {provided.placeholder}
                  </div>
                </div>
              )}
            </Droppable>
          ))}
        </div>
      </div>
    </DragDropContext>
  );
};

export default Dashboard;