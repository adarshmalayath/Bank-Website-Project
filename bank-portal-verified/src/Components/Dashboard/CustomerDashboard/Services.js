import React from "react"
import { Link } from "react-router-dom"
import Sidebar from './Sidebar'
import '../../../css/dashboard.css'

const Services = () => {
    return (
        <>

            <Sidebar />
            <main>
                <div className="container-fluid">

                    <div className="accState m-4">
                        <p className="fw-bold mb-2 me-4">Services</p>
                        <hr/>

                        <div className="row">
                            <div className="col-md-2">
                                <div className="card">
                                    <div className="card-body">
                                        
                                    </div>
                                </div>
                            </div>

                            <div className="col-md-2">
                                <div className="card">
                                    <div className="card-body">
                                        
                                    </div>
                                </div>
                            </div>

                            <div className="col-md-2">
                                <div className="card">
                                    <div className="card-body">
                                        
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                    </div>

                </div>
            </main>

        </>
    )
}

export default Services;