import { useRef } from "react"

export default function EventFeedback() {

    const nameRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);
    const Feedback = useRef<HTMLInputElement>(null);
    interface FeedbackData {
        name:string,
        email:string,
        Feedback:string
    }
    const HandleSubmit = (e: React.SubmitEvent<HTMLFormElement>)=>{
        e.preventDefault()
        if (nameRef.current && emailRef.current && Feedback.current) {
            if (nameRef.current.value && emailRef.current.value && Feedback.current.value) {
                const Data: FeedbackData = {
                    name: nameRef.current.value,
                    email: emailRef.current.value,
                    Feedback: Feedback.current.value
                }
                console.log(Data);
                alert("Check Console for Data")

                nameRef.current.value = "";
                emailRef.current.value = "";
                Feedback.current.value = ""
            }else{
                alert("All Fields requred")
            }
        }
    }
    return(
        <>
            <form onSubmit={HandleSubmit} className="ControlledForm">
                 <input
                    type="Text"
                    className="InputText"
                    ref={nameRef}
                    placeholder="Type Name Here"
                />
                <input
                    type="Text"
                    className="InputText"
                    ref={emailRef}
                    placeholder="Type Email Here"
                />
                <input
                    type="textarea"
                    style={{height:"150px"}}
                    className="InputText"
                    ref={Feedback}
                    placeholder="Type Email Here"
                />
                <button type="submit"> Submit</button>
            </form>
        </>
    )
}