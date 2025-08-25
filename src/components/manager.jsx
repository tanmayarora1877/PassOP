import React from 'react'
import { useRef, useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid';
import { ToastContainer, toast } from 'react-toastify';
const manager = () => {
    const ref = useRef()
    const passwordRef=useRef()
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setpasswordArray] = useState([])

const getPasswords=async()=>{
    let req=await fetch("http://localhost:3000/")
    let passwords = await req.json()
    console.log(passwords)
        setpasswordArray(passwords)

}

    useEffect(() => {
        getPasswords()



    }, [])
// const copyText=(text)=>{                            // text copy krne ke liye aise use krna h
// navigator.clipboard.writeText(text)
// }

// use react-toastify for styling good

    const showPassword = () => {

        if (ref.current.textContent.includes("hide")) {
            ref.current.textContent = "show"
            passwordRef.current.type="password"
        }
        else {
            ref.current.textContent = "hide"
            passwordRef.current.type="text"
        }
    }
    const savePassword = async() => {
        if(form.site.length>3 && form.username.length>3 && form.password.length>3){

// if any such id exists in the db,delete it:
if(form.id){
await fetch("http://localhost:3000/",{method:"DELETE",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:form.id})})
}
        setpasswordArray([...passwordArray,{...form,id:uuidv4()}])
        await fetch("http://localhost:3000/",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...form,id:uuidv4()})})
        // localStorage.setItem("passwords", JSON.stringify([...passwordArray,{...form,id:uuidv4()}]))

        console.log([...passwordArray, form])
        setform({ site: "", username: "", password: "" })
        toast('Saved successfully', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            
            });
        }
        else{
            toast('Password not saved', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
                
                });
        }
    }
    const editPassword = (id) => 
        console.log("editing password with id "+id)
        setform({...passwordArray.filter(item=>item.id===id)[0],id:id})
        setpasswordArray(passwordArray.filter(item=>item.id!==id))

    }
    const deletePassword = async(id) => {
        let con=confirm("do you really want to delete this item")
        if(con){
        console.log("deleting password with id "+id)
        setpasswordArray(passwordArray.filter(item=>item.id!==id))
        let res=await fetch("http://localhost:3000/",{method:"DELETE",headers:{"Content-Type":"application/json"},body:JSON.stringify({id})})
        // localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item=>item.id!==id)))
        toast('Deleted successfully', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            
            });
        }
    }
    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }
    return (
        <>
        <ToastContainer
position="top-right"
autoClose={5000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="dark"

/>
            <div className="absolute top-0 z-[-2] h-screen w-screen rotate-180 transform bg-green-100 bg-[radial-gradient(60%_120%_at_50%_50%,hsla(0,0%,100%,0)_0,rgba(252,205,238,.5)_100%)]"></div>
            <div className="mx-auto max-w-4xl p-4">
                <h1 className='text-4xl text-center font-bold'>
                    <span className='text-green-500 font-bold'>  &lt;</span>
                    Pass
                    <span className='text-green-500 font-bold'>OP/&gt;</span>
                </h1>
                <p className='text-green-900 text-center text-lg'>Your own password manager </p>
                <div className='text-black flex flex-col p-4 gap-8 items-center'>

                    <input value={form.site} onChange={handleChange} className="rounded-full border border-green-500 w-full px-4 py-1" placeholder='Enter website URL' type="text" name="site" id="" />
                    <div className="flex flex-col md:flex-row w-full gap-8">
                        <input value={form.username} onChange={handleChange} className="rounded-full border border-green-500 w-full px-4 py-1" placeholder="Enter Username" type="text" name="username" id="" />
                        <div className="relative">
                            <input ref={passwordRef} value={form.password} onChange={handleChange} className="rounded-full border border-green-500 w-full px-4 py-1" placeholder='Enter Password' type="password" name="password" id="" />
                            <span className='absolute right-[1px] top-[4px] cursor-pointer' ref={ref} onClick={showPassword}><button className='px-2 md:px-0'>show</button></span>
                        </div>
                    </div>
                    <button onClick={savePassword} className='bg-green-500 rounded-full px-8 py-2 w-fit hover:bg-green-600 border border-green-900 '>Save Password</button>

                </div>
                <div className="passwords">
                    <h2 className='font-bold text-xl py-4'>Your passwords</h2>
                    {passwordArray.length ===0 && <div>No passwords to show</div>}
                    {passwordArray.length!==0 && <table className="table-auto w-full rounded-md overflow-hidden">
                        <thead className='bg-green-800 text-white'>
                            <tr>
                                <th className='py-2'>Site</th>
                                <th className='py-2'>Username</th>
                                <th className='py-2'>Password</th>
                                <th className='py-2'>Actions</th>
                            </tr>
                        </thead>
                        <tbody className='bg-green-200'>
                            {passwordArray.map((item,index)=>{
                                return <tr key={index}>
                                <td className='py-2 border border-white text-center w-22'><a href={item.site} target='_blank'>{item.site}</a></td>
                                <td className='py-2 border border-white text-center w-22'>{item.username}</td>
                                <td className='py-2 border border-white text-center w-22'>{item.password}</td>
                                <td className='py-2 border border-white text-center w-22 flex justify-around'><button onClick={()=>{editPassword(item.id)}} className='bg-red-500 rounded-full px-2 text-white w-16 hover:font-bold'>Edit..</button><button onClick={()=>{deletePassword(item.id)}}className='bg-red-500 rounded-full px-2 text-white w-16 hover:font-bold'>Delete</button></td>
                            </tr>
                            })}


                        </tbody>
                    </table>}
                </div>
            </div>
        </>
    )


export default manager
