
import { useState, useEffect } from "react"
import axios from "axios"
import * as XLSX from 'xlsx'
import Chatbot from "../componends/Chatbot"

const AiMail = () => {
    const [msg, setmsg] = useState("")
    const [subject, setsubject] = useState("")
    const [status, setstatus] = useState(false)
    const [emailList, setmail] = useState([])
    const [history, setHistory] = useState([])
   

    useEffect(() => {
        axios.get("https://bullkmail-pro-chatbot-4.onrender.com/history")
            .then(res => setHistory(res.data))
    }, [])

    

    function handlemsg(e) {
        setmsg(e.target.value)
    }
    function handlesend() {
        setstatus(true)
        axios.post("https://bullkmail-pro-chatbot-4.onrender.com/sendMail", { msg: msg, emailList: emailList, subject: subject})
            .then(function (data) {
                if (data.data === true) {
                    alert("Mail Send successfully")
                    setstatus(false)
                    setmsg("")
                    setmail([])
                    setsubject("")
                  
                }
                else {
                    alert("Mail Not send")
                }
            })
    }


    function handlemail(e) {
        const file = e.target.files[0]
        const reader = new FileReader()

        reader.onload = function (e) {

            const data = e.target.result
            const workbook = XLSX.read(data, { type: 'binary' })
            const sheetName = workbook.SheetNames[0]
            const worksheet = workbook.Sheets[sheetName]
            const emailList = XLSX.utils.sheet_to_json(worksheet, { header: 'A' })
            const totalmail = emailList.map(function (item) {
                return item.A

            })
            setmail(totalmail)

        }

        reader.readAsBinaryString(file)
    }

    return (
        <div className="text-center text-white flex ">
           <div className="flex-grow">
                <div className="bg-blue-950 p-5 font-bold text-2xl">
                    <h1>BulkMail</h1>
                </div>
                <div className="bg-blue-800 p-4 text-lg">
                    <h2>We can help your business with sending multiple emails at once</h2>
                </div>
                <div className="bg-blue-700 p-4 text-lg">
                    <h2>Drag and Drop</h2>
                </div>
                <div className="bg-blue-400 p-4 text-lg flex flex-col gap-3 ">
                   
                    <div>
                        <label className="text-gray-700">subject: </label><input onChange={(e) => setsubject(e.target.value)} value={subject} className="outline-none text-black" type="text" />
                    </div>
                    <div>
                        <textarea onChange={handlemsg} value={msg} name="" id="" className=" text-black w-[80%] h-32 rounded outline-none" placeholder=" Enter the email text..."></textarea>
                    </div>
                    <div className="border-2 border-dashed  border-white p-1 md:p-4 m-10 w-fit  mx-auto rounded-xl">
                        <h2 className="text-xl font-bold mb-2">Upload excel file</h2>
                        <input type="file" onChange={handlemail} />
                    </div>

                    <h2>Total emails in the file: {emailList.length}</h2>

                    <button className="bg-blue-950 p-2 rounded text-lg font-bold mt-4 w-fit mx-auto mb-4 hover:bg-blue-700" onClick={handlesend}>{status ? "sending..." : "send"}</button>

                </div>
                <div>
                    <h2 className="bg-blue-300 p-4 text-lg">Developed by Driz</h2>
                </div>
            </div>
            <div className="text-black">
                <Chatbot/>
            </div>

                 </div>
    )
}
export default AiMail 