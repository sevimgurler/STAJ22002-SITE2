import React from 'react'
import Image from "next/image";
import styles from "./page.module.scss";
import { IoIosArrowForward } from "react-icons/io";
import { FaCalendarAlt } from "react-icons/fa";
import { LuPhone } from "react-icons/lu";
import { FaChevronRight } from "react-icons/fa";
import { LiaPiggyBankSolid } from "react-icons/lia";


function filo() {
  return (
    <main>
        <section className={`${styles.section_one}`}>
            <div className='container'>
                <div className='text-center'>
                    <h1 className={`${styles.title} my-3 heading-font`}>Arac Filomuz</h1>
                    <p>Araç filomuzda bulunan araçlarımızı aşağıda görebilirsiniz.</p>
                </div>
                <div className='row my-5'>
                    <div className={`${styles.mobile_padding} col-lg-4`}>
                        <div className='pe-2 mt-2'>
                            <h2 className={`${styles.title} my-3 heading-font`}>MERCEDES TRAVEGO</h2>
                            <div className={`${styles.image} ${styles.image_1}`}>
                                <div className={`${styles.gradient}`}></div>
                                <div className={`${styles.absolute} d-flex justify-content-center`}>
                                    <button className="btn-anim-black d-flex align-items-center justify-content-start"><span className="ms-3 fw-bold">ILETISIM</span><FaChevronRight className="arrow ms-4"/></button>
                                </div>  
                            </div>
                        </div>
                    </div>
                    <div className={`${styles.mobile_padding} col-lg-4`}>
                        <div className='pe-2 mt-2'>
                            <h2 className={`${styles.title} my-3 heading-font`}>MERCEDES TOURİSMO</h2>
                            <div className={`${styles.image} ${styles.image_2}`}>
                                <div className={`${styles.gradient}`}></div>
                                <div className={`${styles.absolute} d-flex justify-content-center`}>
                                    <button className="btn-anim-black d-flex align-items-center justify-content-start"><span className="ms-3 fw-bold">ILETISIM</span><FaChevronRight className="arrow ms-4"/></button>
                                </div>  
                            </div>
                        </div>
                    </div>
                    <div className={`${styles.mobile_padding} col-lg-4`}>
                        <div className='pe-2 mt-2'>
                            <h2 className={`${styles.title} my-3 heading-font`}>OTOKAR SULTAN</h2>
                            <div className={`${styles.image} ${styles.image_3}`}>
                                <div className={`${styles.gradient}`}></div>
                                <div className={`${styles.absolute} d-flex justify-content-center`}>
                                    <button className="btn-anim-black d-flex align-items-center justify-content-start"><span className="ms-3 fw-bold">ILETISIM</span><FaChevronRight className="arrow ms-4"/></button>
                                </div>  
                            </div>
                        </div>
                    </div>
                    <div className={`${styles.mobile_padding} col-lg-4`}>
                        <div className='pe-2 mt-2'>
                            <h2 className={`${styles.title} my-3 heading-font`}>ISUZU NOVO</h2>
                            <div className={`${styles.image} ${styles.image_4}`}>
                                <div className={`${styles.gradient}`}></div>
                                <div className={`${styles.absolute} d-flex justify-content-center`}>
                                    <button className="btn-anim-black d-flex align-items-center justify-content-start"><span className="ms-3 fw-bold">ILETISIM</span><FaChevronRight className="arrow ms-4"/></button>
                                </div>  
                            </div>
                        </div>
                    </div>
                    <div className={`${styles.mobile_padding} col-lg-4`}>
                        <div className='pe-2 mt-2'>
                            <h2 className={`${styles.title} my-3 heading-font`}>MERCEDES SPRİNTER</h2>
                            <div className={`${styles.image} ${styles.image_5}`}>
                                <div className={`${styles.gradient}`}></div>
                                <div className={`${styles.absolute} d-flex justify-content-center`}>
                                    <button className="btn-anim-black d-flex align-items-center justify-content-start"><span className="ms-3 fw-bold">ILETISIM</span><FaChevronRight className="arrow ms-4"/></button>
                                </div>  
                            </div>
                        </div>
                    </div>
                    <div className={`${styles.mobile_padding} col-lg-4`}>
                        <div className='pe-2 mt-2'>
                            <h2 className={`${styles.title} my-3 heading-font`}>VOLKSWAGEN CRAFTER</h2>
                            <div className={`${styles.image} ${styles.image_6}`}>
                                <div className={`${styles.gradient}`}></div>
                                <div className={`${styles.absolute} d-flex justify-content-center`}>
                                    <button className="btn-anim-black d-flex align-items-center justify-content-start"><span className="ms-3 fw-bold">ILETISIM</span><FaChevronRight className="arrow ms-4"/></button>
                                </div>  
                            </div>
                        </div>
                    </div>
                    <div className={`${styles.mobile_padding} col-lg-4`}>
                        <div className='pe-2 mt-2'>
                            <h2 className={`${styles.title} my-3 heading-font`}>MERCEDES VİTO</h2>
                            <div className={`${styles.image} ${styles.image_7}`}>
                                <div className={`${styles.gradient}`}></div>
                                <div className={`${styles.absolute} d-flex justify-content-center`}>
                                    <button className="btn-anim-black d-flex align-items-center justify-content-start"><span className="ms-3 fw-bold">ILETISIM</span><FaChevronRight className="arrow ms-4"/></button>
                                </div>  
                            </div>
                        </div>
                    </div>
                    <div className={`${styles.mobile_padding} col-lg-4`}>
                        <div className='pe-2 mt-2'>
                            <h2 className={`${styles.title} my-3 heading-font`}>VOLKSWAGEN CARAVELLE</h2>
                            <div className={`${styles.image} ${styles.image_8}`}>
                                <div className={`${styles.gradient}`}></div>
                                <div className={`${styles.absolute} d-flex justify-content-center`}>
                                    <button className="btn-anim-black d-flex align-items-center justify-content-start"><span className="ms-3 fw-bold">ILETISIM</span><FaChevronRight className="arrow ms-4"/></button>
                                </div>  
                            </div>
                        </div>
                    </div>
                    <div className={`${styles.mobile_padding} col-lg-4`}>
                        <div className='pe-2 mt-2'>
                            <h2 className={`${styles.title} my-3 heading-font`}>RENAULT MEGANE</h2>
                            <div className={`${styles.image} ${styles.image_9}`}>
                                <div className={`${styles.gradient}`}></div>
                                <div className={`${styles.absolute} d-flex justify-content-center`}>
                                    <button className="btn-anim-black d-flex align-items-center justify-content-start"><span className="ms-3 fw-bold">ILETISIM</span><FaChevronRight className="arrow ms-4"/></button>
                                </div>  
                            </div>
                        </div>
                    </div>
                </div>
            </div>   
        </section>
        <section className={`${styles.section_six}`}>
            <div className={`${styles.orbit}`}></div>
            <div className={`${styles.container} container`}>
              <div className="row">
                <div className="col-lg-6 py-3 text-lg-start text-center">
                  <h2 className={`${styles.title} white-font m-0`}>Aklınıza takılan sorular mı var ?</h2>
                  <h2 className={`${styles.title} white-font m-0`}>Bize ulaşın.</h2>
                </div>
                <div className="col-lg-6 d-flex align-items-center justify-content-lg-end justify-content-center py-3">
                  <div className="d-flex gap-3 justify-content-lg-end justify-content-center align-items-center">
                    <div className={`${styles.badge} d-flex gap-2 align-items-center`}>
                      <div className={`${styles.icon}`}>
                        <LuPhone />
                      </div>
                      <div>
                        <p>İletişim 24/7</p>
                        <a>+90 (232) 570 01 30</a>
                      </div>
                    </div>
                    <button className="btn-anim d-flex align-items-center justify-content-start"><span className="ms-3 fw-bold">TALEP OLUŞTUR</span><FaChevronRight className="ms-4"/></button>
                  </div>  
                </div>
              </div>   
            </div>
        </section>
    </main>
  )
}

export default filo