// import { useState, useEffect } from "react"
// import axios from "axios"
// import * as XLSX from 'xlsx'

// const Mail = () => {
//     const [msg, setmsg] = useState("")
//     const [subject, setsubject] = useState("")
//     const [status, setstatus] = useState(false)
//     const [emailList, setmail] = useState([])
//     const [history, setHistory] = useState([])
   

//     useEffect(() => {
//         axios.get("https://bullkmail-pro-chatbot-4.onrender.com/history")
//             .then(res => setHistory(res.data))
//     }, [])

    

//     function handlemsg(e) {
//         setmsg(e.target.value)
//     }
//     function handlesend() {
//         setstatus(true)
//         axios.post("https://bullkmail-pro-chatbot-4.onrender.com/sendMail", { msg: msg, emailList: emailList, subject: subject})
//             .then(function (data) {
//                 if (data.data === true) {
//                     alert("Mail Send successfully")
//                     setstatus(false)
//                     setmsg("")
//                     setmail([])
//                     setsubject("")
                  
//                 }
//                 else {
//                     alert("Mail Not send")
//                 }
//             })
//     }


//     function handlemail(e) {
//         const file = e.target.files[0]
//         const reader = new FileReader()

//         reader.onload = function (e) {

//             const data = e.target.result
//             const workbook = XLSX.read(data, { type: 'binary' })
//             const sheetName = workbook.SheetNames[0]
//             const worksheet = workbook.Sheets[sheetName]
//             const emailList = XLSX.utils.sheet_to_json(worksheet, { header: 'A' })
//             const totalmail = emailList.map(function (item) {
//                 return item.A

//             })
//             setmail(totalmail)

//         }

//         reader.readAsBinaryString(file)
//     }

//     return (
//         <div className="text-center bg-white text-white flex ">
//            <div className="flex-grow">
//                 <div className="bg-blue-950 p-5 font-bold text-2xl">
//                     <h1>BulkMail</h1>
//                 </div>
//                 <div className="bg-blue-800 p-4 text-lg">
//                     <h2>We can help your business with sending multiple emails at once</h2>
//                 </div>
//                 <div className="bg-blue-700 p-4 text-lg">
//                     <h2>Drag and Drop</h2>
//                 </div>
//                 <div className="bg-blue-400 p-4 text-lg flex flex-col gap-3 ">
                   
//                     <div>
//                         <label className="text-gray-700">subject: </label><input onChange={(e) => setsubject(e.target.value)} value={subject} className="outline-none text-black" type="text" />
//                     </div>
//                     <div>
//                         <textarea onChange={handlemsg} value={msg} name="" id="" className=" text-black w-[80%] h-32 rounded outline-none" placeholder=" Enter the email text..."></textarea>
//                     </div>
//                     <div className="border-2 border-dashed  border-white p-1 md:p-4 m-10 w-fit  mx-auto rounded-xl">
//                         <h2 className="text-xl font-bold mb-2">Upload excel file</h2>
//                         <input type="file" onChange={handlemail} />
//                     </div>

//                     <h2>Total emails in the file: {emailList.length}</h2>

//                     <button className="bg-blue-950 p-2 rounded text-lg font-bold mt-4 w-fit mx-auto mb-4 hover:bg-blue-700" onClick={handlesend}>{status ? "sending..." : "send"}</button>

//                 </div>
//                 <div>
//                     <h2 className="bg-blue-300 p-4 text-lg">Developed by Driz</h2>
//                 </div>
//             </div>

// <div className=" w-1/2 ">
//   <h2 className="text-xl text-blue-500 font-bold mb-2">Mail History</h2>
//   <table className="w-full border">
//     <thead>
//       <tr className="bg-blue-300">
//         <th className="border px-2">Subject</th>
//         <th className="border px-2">Message</th>
//         <th className="border px-2">Emails</th>
//         <th className="border px-2">Status</th>
//         <th className="border px-2">Date</th>
//       </tr>
//     </thead>
//     <tbody>
//        {history.length === 0?(
//      <td colSpan={5}  className="text-center p-4 ">
//          <img src="https://static.vecteezy.com/system/resources/previews/021/975/492/non_2x/search-not-found-3d-render-icon-illustration-with-transparent-background-empty-state-png.png"  className=" h-32 mx-auto rounded-lg" alt="" />
       
//       </td>):(
    
//       history.map((item, index) => (
//         <tr key={index} className="text-black">
//           <td className="border px-2">{item.subject}</td>
//           <td className="border px-2 ">{item.message}</td>
//           <td className="border px-2">{item.emailList.length}</td>
//           <td className="border px-2">{item.status}</td>
//           <td className="border px-2">{new Date(item.timestamp).toLocaleString()}</td>
//         </tr>
//       )))}
//     </tbody>
//   </table>
// </div>



//          </div>
//     )
// }
// export default Mail 


import { useState, useEffect } from "react";
import axios from "axios";
import * as XLSX from "xlsx";

const Mail = () => {
  const [msg, setMsg] = useState("");
  const [subject, setSubject] = useState("");
  const [status, setStatus] = useState(false);
  const [emailList, setEmailList] = useState([]);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    axios.get("https://bullkmail-pro-chatbot-4.onrender.com/history")
      .then(res => setHistory(res.data));
  }, []);

  const handleMsg = (e) => setMsg(e.target.value);

  const handleSend = () => {
    if (!subject || !msg || emailList.length === 0) {
      alert("Please enter subject, message, and upload emails.");
      return;
    }
    setStatus(true);
    axios.post("https://bullkmail-pro-chatbot-4.onrender.com/sendMail", { msg, emailList, subject })
      .then((res) => {
        if (res.data === true) {
          alert("Mail sent successfully!");
          setStatus(false);
          setMsg("");
          setEmailList([]);
          setSubject("");
        } else {
          alert("Mail not sent.");
        }
      });
  };

  const handleMail = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onload = function (e) {
      const data = e.target.result;
      const workbook = XLSX.read(data, { type: "binary" });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const emails = XLSX.utils.sheet_to_json(worksheet, { header: "A" }).map(item => item.A);
      setEmailList(emails);
    };

    reader.readAsBinaryString(file);
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50 text-gray-900 p-4 md:p-8 gap-6">
      
      {/* Left Section: Bulk Mail Form */}
      <div className="flex-1 bg-white rounded-xl shadow-lg p-6 md:p-8 flex flex-col gap-6">
        <h1 className="text-3xl font-bold text-blue-800 mb-2">Bulk Mail</h1>
        <p className="text-gray-600 mb-4">Send multiple emails effortlessly and keep track of your history.</p>

        <div className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <textarea
            value={msg}
            onChange={handleMsg}
            placeholder="Enter your email message..."
            className="w-full h-32 p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
          />

          <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 text-center cursor-pointer hover:border-blue-400 transition">
            <label className="cursor-pointer">
              Upload Excel file
              <input type="file" onChange={handleMail} className="hidden" />
            </label>
            <p className="text-gray-500 mt-1">Supported: .xlsx files</p>
          </div>

          <p className="text-gray-700">Total Emails: <span className="font-semibold">{emailList.length}</span></p>

          <button
            onClick={handleSend}
            disabled={status}
            className={`w-full md:w-fit mx-auto bg-blue-700 text-white font-bold px-6 py-3 rounded-lg hover:bg-blue-600 transition ${
              status ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {status ? "Sending..." : "Send Emails"}
          </button>
        </div>

        <p className="text-gray-400 text-sm mt-auto text-center">Developed by Driz</p>
      </div>

      {/* Right Section: Mail History */}
      <div className="flex-1 bg-white rounded-xl shadow-lg p-6 md:p-8 overflow-x-auto">
        <h2 className="text-2xl font-bold text-blue-700 mb-4">Mail History</h2>
        <table className="min-w-full border border-gray-200 text-left">
          <thead className="bg-blue-100">
            <tr>
              <th className="px-3 py-2 border">Subject</th>
              <th className="px-3 py-2 border">Message</th>
              <th className="px-3 py-2 border">Emails</th>
              <th className="px-3 py-2 border">Status</th>
              <th className="px-3 py-2 border">Date</th>
            </tr>
          </thead>
          <tbody>
            {history.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-6 text-center">
                  <img
                    src="https://static.vecteezy.com/system/resources/previews/021/975/492/non_2x/search-not-found-3d-render-icon-illustration-with-transparent-background-empty-state-png.png"
                    alt="No data"
                    className="h-32 mx-auto"
                  />
                  <p className="text-gray-500 mt-2">No history found</p>
                </td>
              </tr>
            ) : (
              history.map((item, idx) => (
                <tr key={idx} className="hover:bg-gray-50">
                  <td className="border px-3 py-2">{item.subject}</td>
                  <td className="border px-3 py-2">{item.message}</td>
                  <td className="border px-3 py-2">{item.emailList.length}</td>
                  <td className="border px-3 py-2">{item.status}</td>
                  <td className="border px-3 py-2">{new Date(item.timestamp).toLocaleString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default Mail;
