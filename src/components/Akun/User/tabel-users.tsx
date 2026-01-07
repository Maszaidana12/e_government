
import { DataUsers } from "lib/data";
import { EditUsersButton, DeleteUsersButton } from '../buttons';

const kolom = [
  { label: "NIK", key: "nik" },
  { label: "Nama", key: "nama" },
  { label: "Peran", key: "peran" },
  { label: "Password", key: "password" },
  { label: "Images", key: "images" },
  { label: "Waktu Pembuatan", key: "createdAt" },
  { label: "Pengaturan", key: "actions" },
] as const;

const TabelUsers = async() => {
  const data = await DataUsers();
  
  return (
    <div className="w-full h-full">
      <div className="max-w-full overflow-x-auto overflow-y-auto rounded-lg shadow-md border border-gray-200">
          <table className='min-w-max text-sm text-center font-outfit text-gray-600 bg-white'>
      <thead>
        <tr>
          {kolom.map((col, idx) => (
            <th
              key={idx}
              className={`px-10 py-3 text-center ${col.label === 'Pengaturan'}`}
            >
              {col.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        
          {data.map((data, idx: number) => (
            <tr 
            key = {data.id|| idx} 
            className="bg-white border-b"
            >
              {kolom.map((col,i)=>(
                <td  
                key={i}
                className={`px-4 py-3 border-b border-gray-200 truncate max-w-[200px] ${col.label === "Pengaturan" ? 'text-center' : ''
                }`}
                
                >
                 {col.key === "actions" ? (
                <div className="items-center">
                    <EditUsersButton id={data.id}/>
                    <DeleteUsersButton id={data.id} />
                </div>
                ) : (
                String(data[col.key as keyof typeof data] ?? "")
                )}         
            </td>
              ))}         
              </tr>
          ))}
      </tbody>
    </table>
    </div>
    </div>
    
    
  )
}

export default TabelUsers
