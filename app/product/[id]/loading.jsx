

export default function Loading() {
    return (
        <>

            <div className="container my-5">
                <div className="row">
                    <div className="col-lg-6 col-md-6 mb-4">
                        <div className="placeholder-glow">
                            <div className="placeholder" style={{ height: "400px", borderRadius: "12px" }}></div>
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-6">
                        <div className="placeholder-glow">
                            <h1 className="placeholder col-8 mb-3"></h1>
                            <div className="placeholder col-4 mb-3" style={{ height: "2rem" }}></div>
                            <div className="placeholder col-12 mb-2"></div>
                            <div className="placeholder col-12 mb-2"></div>
                            <div className="placeholder col-8 mb-4"></div>
                            <div className="placeholder col-6 mb-3"></div>
                            <div className="placeholder col-4"></div>
                        </div>
                    </div>
                </div>
                <div className="row mt-5">
                    <div className="col-12">
                        <div className="placeholder-glow">
                            <h2 className="placeholder col-3 mb-3"></h2>
                            <div className="placeholder col-12 mb-2"></div>
                            <div className="placeholder col-12 mb-2"></div>
                            <div className="placeholder col-8 mb-2"></div>
                            <div className="placeholder col-10"></div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}
