import AddMachine from '../component/AddMachine';
import Navbar from '../component/Navbar';

function AddMachinePage() {
  return (
    <div className="min-h-screen bg-gray-100">
    

      <div className="p-6 flex justify-center">
        <div className="w-full max-w-md">
          <AddMachine onAdd={() => {}} />
        </div>
      </div>
    </div>
  );
}

export default AddMachinePage;