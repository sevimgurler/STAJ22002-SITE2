import React from 'react'
import Image from "next/image";
import styles from "./page.module.scss";
import { FaChevronRight } from "react-icons/fa";
import { FaMoneyBillTrendUp } from "react-icons/fa6";
import { TbFileReport } from "react-icons/tb";
import { LiaPiggyBankSolid } from "react-icons/lia";
import { FaBusinessTime } from "react-icons/fa";
import { AiOutlineRocket } from "react-icons/ai";
import { LuPhone } from "react-icons/lu";
import { IoIosArrowForward } from "react-icons/io";
import { FaArrowRight } from "react-icons/fa";


function egitim() {
  return (
    <main>
        <section className={`${styles.section_five}`}>
          <div className='container'>
            <div className='row'>
              <div className='col-lg-7 order-1 order-lg-3 d-flex justify-content-lg-end justify-content-center mb-5'>
                <div className={`${styles.image} position-relative`}>
                  <Image alt="" src="/images/about_shape02.png" width={105} height={94} className={`${styles.animation_two}`}></Image>
                </div>
              </div>
              <div className='col-lg-5 order-2'>
                <span className={`${styles.title_line}`}>Eğitim</span>
                <h1 className={`${styles.title} my-3 heading-font`}>Personel Taşımacılığında Mükemmeliyet İçin Eğitim</h1>
                <p>Demir Group, personel taşımacılığı hizmetlerinde uzun yıllara dayanan deneyimi ve eğitimli kadrosuyla öne çıkar. Sürücülerimiz, güvenlik ve konfor konularında özel eğitim alarak, siz değerli müşterilerimizin ulaşımını sorunsuz ve konforlu bir şekilde sağlamaktadır.</p>
                <div className="d-flex align-items-start mt-4">
                  <div className={`${styles.icon} d-flex justify-content-center align-items-center`}>  
                    <FaArrowRight />
                  </div>
                  <div className={`${styles.icon_text}`}>
                    <div className='ms-3'>
                      <h5>Sürücülerimiz, güvenli sürüş ve müşteri ilişkileri konusunda özel eğitim almış profesyonellerden oluşmaktadır.</h5>
                    </div>
                  </div>
                </div>
                <div className="d-flex align-items-start mt-4">
                  <div className={`${styles.icon} d-flex justify-content-center align-items-center`}>  
                    <FaArrowRight />
                  </div>
                  <div className={`${styles.icon_text}`}>
                    <div className='ms-3'>
                      <h5>Araçlarımız, yönetmeliklere uygun donanım ve konforu sağlayacak şekilde düzenlenmiştir.</h5>
                    </div>
                  </div>
                </div>
                <div className="d-flex align-items-start mt-4">
                  <div className={`${styles.icon} d-flex justify-content-center align-items-center`}>  
                    <FaArrowRight />
                  </div>
                  <div className={`${styles.icon_text}`}>
                    <div className='ms-3'>
                      <h5>Demir Group olarak personel taşımacılığında "Zaman Sizin İçin Önemli ise Biz Buradayız" prensibiyle hizmet veriyoruz.</h5>
                    </div>
                  </div>
                </div>
                <div className="d-flex align-items-start mt-4">
                  <div className={`${styles.icon} d-flex justify-content-center align-items-center`}>  
                    <FaArrowRight />
                  </div>
                  <div className={`${styles.icon_text}`}>
                    <div className='ms-3'>
                      <h5>Ulaşım hizmetinizi yerine getirmek ve sizleri de referanslarımız arasında görmekten onur duyarız.</h5>
                    </div>
                  </div>
                </div>
                <div className="d-flex mt-3">
                  <button className="btn-anim d-flex align-items-center justify-content-start"><span className="ms-3 fw-bold">HIZMETLERIMIZ</span><FaChevronRight className="ms-4"/></button>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className={`${styles.section_two}`}>
        <div className="container">
          <div className="row">
            <div className="col-md-4">
              <div className={`${styles.main_box} spinning d-inline-block my-4`}>
                <div className="d-flex align-items-center gap-3 p-4">
                  <div className={`${styles.main_icon_padding}`}>
                    <div className={`${styles.main_icon} spinning-icon d-flex justify-content-center align-items-center`}>
                      <FaMoneyBillTrendUp />
                    </div>
                  </div>
                  <div>  
                    <p className={`heading-font`} href="#" style={{lineHeight:".8",fontSize:"20px",fontWeight:"800"}}>Kaliteli hizmet</p>
                    <small>Ödün vermeyen, üst düzey hizmet anlayışı</small>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className={`${styles.main_box} spinning d-inline-block my-4`}>
                <div className="d-flex align-items-center gap-3 p-4">
                  <div className={`${styles.main_icon_padding}`}>
                    <div className={`${styles.main_icon} spinning-icon d-flex justify-content-center align-items-center`}>
                      <FaMoneyBillTrendUp/>
                    </div>
                  </div>
                  <div>  
                    <p className={`heading-font`} href="#" style={{lineHeight:".8",fontSize:"20px",fontWeight:"800"}}>Memnuniyet</p>
                    <small>Müşteri odaklı hizmet anlayışı</small>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className={`${styles.main_box} spinning d-inline-block my-4`}>
                <div className="d-flex align-items-center gap-3 p-4">
                  <div className={`${styles.main_icon_padding}`}>
                    <div className={`${styles.main_icon} spinning-icon d-flex justify-content-center align-items-center`}>
                      <FaMoneyBillTrendUp />
                    </div>
                  </div>
                  <div>  
                    <p className={`heading-font`} href="#" style={{lineHeight:".8",fontSize:"20px",fontWeight:"800"}}>Güven</p>
                    <small>Sürprizlere yer vermeyen hizmet anlayışı</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className={`${styles.section_four}`}>
            <div className='container'>
                <div className='row d-flex align-items-center justify-content-lg-start justify-content-center text-lg-start text-center'>
                    <div className='col-lg-6'>
                        <span className={`lavender-badge`}>Hizmetlerimiz</span>
                        <h1 className={`${styles.title} my-3 heading-font`}>Size özel hizmetlerimiz</h1>
                    </div>
                    <div className='col-lg-6 d-flex justify-content-lg-end justify-content-center'>
                      <button className="btn-anim-lg d-flex align-items-center justify-content-start"><span className="ms-4 fw-bold">TÜM HIZMETLERIMIZ</span><FaChevronRight className="ms-4"/></button>
                    </div>
                </div>
                <div className='row my-5'>
                    <div className='col-lg-4'>
                        <div className='pe-2'>
                            <div className={`${styles.image} ${styles.image_1}`}>
                                <div className={`${styles.gradient}`}></div>
                                <div className={`${styles.absolute}`}></div>
                                <div className={`${styles.icon} d-flex justify-content-center align-items-center`}><LiaPiggyBankSolid /></div>
                                <a href="/" className={`${styles.title}`}>Personel taşımacılığı</a>
                            </div>
                        </div>
                    </div>
                    <div className='col-lg-4'>
                        <div className='pe-2'>
                            <div className={`${styles.image} ${styles.image_2}`}>
                                <div className={`${styles.gradient}`}></div>
                                <div className={`${styles.absolute}`}></div>
                                <div className={`${styles.icon} d-flex justify-content-center align-items-center`}><LiaPiggyBankSolid /></div>
                                <a href="/" className={`${styles.title}`}>Özel transfer hizmetleri</a>
                            </div>
                        </div>
                    </div>
                    <div className='col-lg-4'>
                        <div className='pe-2'>
                            <div className={`${styles.image} ${styles.image_3}`}>
                                <div className={`${styles.gradient}`}></div>
                                <div className={`${styles.absolute}`}></div>
                                <div className={`${styles.icon} d-flex justify-content-center align-items-center`}><LiaPiggyBankSolid /></div>
                                <a href="/" className={`${styles.title}`}>Filo araç kiralama</a>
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

export default egitim