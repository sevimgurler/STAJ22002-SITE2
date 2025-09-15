import React from 'react'
import Image from "next/image";
import styles from "./page.module.scss";
import { IoIosArrowForward } from "react-icons/io";
import { FaLocationDot } from "react-icons/fa6";
import { FaPhoneVolume } from "react-icons/fa6";
import { FaEnvelope } from "react-icons/fa";

function iletisim() {
  return (
    <main>
        <section className={`${styles.section_one}`}>
            <div className={`${styles.background}`}></div>
            <Image alt="" src="/images/1.webp" width={600} height={160} style={{position:"absolute",top:"0",left:"0",zIndex:"-1"}}></Image>
            <Image alt="" src="/images/2.webp" width={200} height={75} style={{position:"absolute",top:"0",right:"100px",zIndex:"-1"}}></Image>
            <div className="container text-center">
                <h2 className={`${styles.title} white-font m-0 text-center my-3`}>İletişim</h2>
                <div>
                    <a href="/" className='me-1'>Ana sayfa</a>
                    <IoIosArrowForward className={`${styles.icon} me-1`}/>
                    <span>İletişim</span>
                </div>
            </div>
        </section>
        <section className={`${styles.section_two}`}>
            <div className='container'>
                <div className='row'>
                    <div className='col-lg-6'>
                        <div className={`${styles.image}`}></div>
                    </div>
                    <div className={`${styles.padding} col-lg-6 d-flex align-items-center`}>
                        <div>
                            <h1 className="fw-title heading-font">
                                Ofis adreslerimiz
                            </h1>
                            <h3 className='fw-bold'>
                                Merkez ofis
                            </h3>
                            <div className={`${styles.contact}`}>
                                <div className='mt-4'><FaLocationDot className='me-2 mb-2'/>Dumlupınar Mah. 86 Sk. No:44 Buca - İZMİR</div>
                                <div className='mt-3'><FaPhoneVolume className='me-2 mb-2'/>+90 (232) 570 01 30</div>
                                <div className='mt-3'><FaEnvelope className='me-2 mb-2'/>info@demirgroup.com.tr</div>
                            </div>
                        </div>
                    </div>
                </div>
                
            </div>
        </section>
        <section className={`${styles.section_three}`}>
            <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d24975.505657427933!2d27.702148!3d38.512136!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14b99c12d8f09d03%3A0xd41550112a4f2506!2sSad%C4%B1klar%20Tekstil%2C%20Turgutlu!5e0!3m2!1str!2str!4v1723687317923!5m2!1str!2str"
                width="100%"
                height="450"
                style={{ border: "0" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
            />
        </section>
    </main>
  )
}

export default iletisim