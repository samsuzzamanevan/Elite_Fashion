import React, { useEffect, useState } from 'react'
import Navbar from '../Layouts/Navbar';
import { FaSearch } from "react-icons/fa";
import { useDispatch, useSelector } from 'react-redux';
import { getDatabase, ref, remove, set } from 'firebase/database';
import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import { toast, ToastContainer } from 'react-toastify';
import { CircularProgress } from 'react-loader-spinner';



function Search() {



    const style = {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 300,
        bgcolor: 'background.paper',
        boxShadow: 24,
        p: 4,
        borderRadius: "12px"
    };



    let [searchInp, setSearchInp] = useState('')
    let [result, setResult] = useState([])
    let arr = useSelector(state => state.name.value)
    let [loader, setLoader] = useState(false)

    const db = getDatabase()


    let searchPro = () => {
        setResult(arr.filter(item => item.Code === searchInp))
    }

    const dispatch = useDispatch()

    let deletePro = (id) => {
        setLoader(true)
        remove(ref(db, 'informations/' + id))
            .then(() => {
                setResult([])
                setSearchInp('')
                setLoader(false)
                toast.success("Successfully removed")
            })
            .catch(() => {
                setLoader(false)
                toast.error("Something went wrong")
            })
    }



    let [editimg, setEditimg] = useState(null)
    let [editcode, setEditcode] = useState('')
    let [editcolors, setEditcolors] = useState('')
    let [editpant, setEditpant] = useState('')
    let [editorna, setEditorna] = useState('')
    let [editcollect, setEditcollect] = useState('')
    let [editprice, setEditprice] = useState('')
    let [uploading, setUploading] = useState(false)



    let [id, setId] = useState('')

    let edit = (id) => {
        setId(id)
        arr.find(item => {
            if (item.id === id) {
                setEditimg(item.Image)
                setEditcode(item.Code)
                setEditcolors(item.Colors)
                setEditpant(item.Pant)
                setEditorna(item.Orna)
                setEditcollect(item.Collect)
                setEditprice(item.Price)
            }
            return
        })
        handleOpen()
    }


    let [preimg, setPreimg] = useState(null)

    let colimgfret = (e) => {
        const file = e.target.files?.[0]

        if (!file) {
            return
        }

        if (!file.type.startsWith('image/')) {
            toast.error("Please select an image file")
            e.target.value = ''
            return
        }

        const previewUrl = URL.createObjectURL(file)
        setPreimg(previewUrl)
        setUploading(true)
        let formdata = new FormData()
        formdata.append("file", file)
        formdata.append("upload_preset", 'EliteFashiion')
        fetch("https://api.cloudinary.com/v1_1/z7dn9zdp/image/upload", {
            method: "POST",
            body: formdata
        })
            .then((res) => res.json())
            .then(res => {
                if (!res.secure_url) {
                    throw new Error(res.error?.message || "Image upload failed")
                }
                setEditimg(res.secure_url)
            })
            .catch(() => {
                toast.error("Image upload failed. Please try again")
            })
            .finally(() => {
                URL.revokeObjectURL(previewUrl)
                setUploading(false)
            })
    }

    const [open, setOpen] = React.useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => {
        setOpen(false)
        setPreimg(null)
    };



    let update = () => {
        if (!editimg) {
            toast.error("Please upload an image before updating")
            return
        }

        if (!editcode || !editcolors || !editpant.trim() || !editorna.trim() || !editcollect.trim() || !editprice) {
            toast.error("Please fill in all fields")
            return
        }

        if (Number(editcolors) < 1 || Number(editprice) < 1) {
            toast.error("Colors and price must be greater than zero")
            return
        }

        setLoader(true)

        set(ref(db, 'informations/' + id), {
            Image: editimg || null,
            Code: editcode,
            Colors: editcolors,
            Pant: editpant,
            Orna: editorna,
            Price: editprice,
            Collect: editcollect
        })
            .then(() => {
                handleClose()
                setLoader(false)
                toast.success("Successfully Updated")
            })
            .catch(() => {
                setLoader(false)
                toast.error("Something Went Wrong")
            })
    }



    useEffect(() => {
        if (searchInp) {
            setResult(arr.filter(item => item.Code === searchInp))
        }
    }, [arr, searchInp])




    return (
        <>
            <Navbar />
            <div className='px-3 my-5'>
                <label htmlFor="search" className='font-normal!'>Search here by Code Number :</label>
                <div className='w-full relative border-t border-b border-l border-[#b5b3b3] rounded-l-md rounded-b-md rounded-t-md'>
                    <input type="search" className='outline-none w-[85.5%]! border-0! ' placeholder='Search by Code' name="" id="search" onChange={(e) => setSearchInp(e.target.value)} value={searchInp} />
                    <div className=' bg-[#3045738b] inline-block p-[9.2px] px-[9.5px] rounded-tr-md rounded-br-md absolute top-0 right-0' onClick={searchPro}>
                        <FaSearch className='text-2xl text-[#fffdfdce]' />
                    </div>
                </div>

            </div>

            {
                result.length > 0
                    ? result.map((item, index) => {
                        return <div key={index} className="w-9/10 overflow-hidden rounded-[18px] border border-[#eee] bg-white font-[Arial] text-[#202124] shadow-[0_8px_30px_rgba(0,0,0,0.07)] my-10 mx-auto py-7">


                            <div className="mx-auto relative w-50 lg:w-60 xl:w-70 2xl:w-80 h-60.5 lg:h-70.5 xl:h-80.5 2xl:h-90.5 bg-[#f7f7f7] p-3">
                                <img
                                    src={item.Image}
                                    alt="Product 507"
                                    className="h-full w-full rounded-xl object-top object-cover"
                                />
                            </div>


                            <div className="pt-4 px-4">

                                <span className="mx-auto block w-12.5 rounded-sm bg-[#fefefe] px-2 py-0.5 text-center text-lg font-semibold text-[#222] shadow-[0_0_15px_rgba(0,0,0,0.2)]">
                                    {item.Code}
                                </span>

                                <div>


                                    <h2 className="my-3 text-xl font-semibold">
                                        Product Details
                                    </h2>
                                </div>


                                <div className="flex flex-col">

                                    <div className="flex items-center justify-between gap-2 border-b border-[#f0f0f0] py-1">
                                        <span className="text-[13px] text-[#777]">Color</span>
                                        <span className="text-right text-[13px] font-semibold">
                                            {item.Colors}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between gap-2 border-b border-[#f0f0f0] py-1">
                                        <span className="text-[13px] text-[#777]">Pant</span>
                                        <span className="text-right text-[13px] font-semibold">
                                            {item.Pant}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between gap-2 border-b border-[#f0f0f0] py-1">
                                        <span className="text-[13px] text-[#777]">Orna</span>
                                        <span className="text-right text-[13px] font-semibold">
                                            {item.Orna}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between gap-2 border-b border-[#f0f0f0] py-1">
                                        <span className="text-[13px] text-[#777]">
                                            Collected From
                                        </span>
                                        <span className="text-right text-[13px] font-semibold">
                                            {item.Collect}
                                        </span>
                                    </div>

                                </div>


                                <div className="mt-3 flex items-center justify-between rounded-sm bg-[#f7f9fc] px-3 py-1">
                                    <span className="text-[13px] text-[#777]">
                                        Price
                                    </span>

                                    <span className="text-[22px] text-[#222] font-semibold">
                                        {`৳${item.Price}`}
                                    </span>
                                </div>


                                <div className="mt-3 flex gap-3 justify-center">


                                    <button className='h-9.5 px-10 align-middle text-base bg-[#b6b6fa79] font-semibold text-blue-500 font-[inter] rounded-md '
                                        onClick={() => edit(item.id)}
                                    >Edit</button>
                                    <button className='h-9.5 px-10 align-middle text-base bg-[#fff0f0] text-[#e53935] font-semibold font-[inter] rounded-md '
                                        onClick={() => deletePro(item.id)}>Delete</button>




                                </div>

                            </div>
                        </div>
                    })
                    :
                    <p className='text-2xl font-bold text-center my-50'>No Item Found</p>
            }






            <Modal
                keepMounted
                open={open}
                aria-labelledby="keep-mounted-modal-title"
                aria-describedby="keep-mounted-modal-description"
            >
                <Box sx={style}>
                    <div className='flex items-center flex-col gap-y-5'>
                        <div>
                            <div className='w-10/10 h-60 overflow-hidden'>
                                <img src={preimg ? preimg : editimg} alt="" className='w-full h-full object-cover object-top' />
                            </div>
                            <label htmlFor="image" className='py-1 px-2.5 bg-blue-500 text-white'>Upload a image</label>
                            <input type="file" id='image' className='hidden!' onChange={(e) => colimgfret(e)} />
                        </div>

                        <input type="number" name="" id="" placeholder='Code Number' value={editcode} onChange={(e) => setEditcode(e.target.value)} />
                        <input type="number" name="" id="" placeholder='Colors' value={editcolors} onChange={(e) => setEditcolors(e.target.value)} />
                        <input type="text" name="" id="" placeholder='Pant' value={editpant} onChange={(e) => setEditpant(e.target.value)} />
                        <input type="text" name="" id="" placeholder='Orna' value={editorna} onChange={(e) => setEditorna(e.target.value)} />
                        <input type="text" name="" id="" placeholder='Collect' value={editcollect} onChange={(e) => setEditcollect(e.target.value)} />
                        <input type="number" name="" id="" placeholder='Price' value={editprice} onChange={(e) => setEditprice(e.target.value)} />

                        {
                            loader
                                ? <div className='fixed flex justify-center w-full top-[50%]'>
                                    <CircularProgress
                                        height="50"
                                        width="50"
                                        color="#000000"
                                        ariaLabel="circular-progress-loading"
                                        wrapperStyle={{}}
                                        wrapperClass="wrapper-class"
                                        visible={true}
                                        strokeWidth={2}
                                        animationDuration={1}
                                    />
                                </div>
                                : ''
                        }

                        <div>
                            <button className='py-1 px-3 bg-blue-500 font-[inter] text-white rounded-md me-2' onClick={handleClose}>Cancel</button>
                            <button
                                className='py-1 px-3 bg-blue-500 font-[inter] text-white rounded-md disabled:cursor-not-allowed disabled:opacity-60'
                                onClick={update}
                                disabled={loader || uploading}
                            >
                                {uploading ? "Uploading..." : "Update"}
                            </button>
                        </div>

                    </div>

                </Box>
            </Modal>


            <ToastContainer />


        </>
    )
}

export default Search
