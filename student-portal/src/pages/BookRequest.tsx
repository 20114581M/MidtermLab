import { useState } from "react"

export default function BookRequest() {
    const [requestDetails, SetRequestDetails] = useState({
        StudentName:"",
        StudentID:"",
        Author: "",
        BookTitle: "",
        Reason: ""
    })
    const [requestList, setRequestList] = useState<any[]>([])
    const HandleInputs = (e: React.ChangeEvent<HTMLInputElement>) => {
        const AvquiredInput = e.currentTarget;
        const {name,value} = AvquiredInput;

        SetRequestDetails( (prev)=>({
            ...prev,
            [name]:value
        })  )   
    }
    const HadleSubmit = (e: React.SubmitEvent<HTMLFormElement>) =>{
        e.preventDefault();
        if (requestDetails.StudentName && requestDetails.StudentID && requestDetails.Reason && requestDetails.BookTitle && requestDetails.Author) {
            setRequestList( (prev)=>[...prev,requestDetails]  )
            SetRequestDetails({
                StudentName:"",
        StudentID:"",
        Author: "",
        BookTitle: "",
        Reason: ""
            })
        }else{
            alert("All fields Required")
        }
        
    }
    console.log(requestList)
    return(
        <>

        <h1>Book A request (Controlled)</h1>
            <form onSubmit={HadleSubmit} className="ControlledForm">
                <input
                    type="Text"
                    className="InputText"
                    name="StudentName"
                    onChange={HandleInputs}
                    value={requestDetails.StudentName}
                    placeholder="Type Name Here"
                />
                <input
                    type="Text"
                    className="InputText"
                    name="StudentID"
                    onChange={HandleInputs}
                    value={requestDetails.StudentID}
                    placeholder="Type StudentID here"
                />
                <input
                    type="Text"
                    className="InputText"
                    name="Author"
                    onChange={HandleInputs}
                    value={requestDetails.Author}
                    placeholder="Type Author Here"
                />
                <input
                    type="Text"
                    className="InputText"
                    name="BookTitle"
                    onChange={HandleInputs}
                    value={requestDetails.BookTitle}
                    placeholder="Type Book Title Here"
                />
                <input
                    type="TextArea"
                    className="InputText"
                    style={{height:"200px"}}
                    name="Reason"
                    onChange={HandleInputs}
                    value={requestDetails.Reason}
                    placeholder="Type Reason here"
                />
                <button type="submit"> Submit</button>
            </form>


            <br/>
            <br/>
            <table>
                <thead>
                    <tr>
                        <th>Student Name</th>
                        <th>Student ID</th>
                        <th>Book</th>
                        <th>Author</th>
                        <th>Reason</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        requestList.map( (eachRequest,index)=>{
                            return(
                                <tr key={index}>
                                    <td>{eachRequest.StudentName}</td>
                                    <td>{eachRequest.StudentID}</td>
                                    <td>{eachRequest.BookTitle}</td>
                                    <td>{eachRequest.Author}</td>
                                    <td>{eachRequest.Reason}</td>
                                </tr>
                            )
                        } )
                    }
                </tbody>
            </table>
        </>
    )
}