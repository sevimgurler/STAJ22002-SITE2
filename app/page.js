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

export default function Home() {
  return (
    <main>
      <section className={`${styles.section_one}`}>
        <div className='container'>
          <div className='row'>
            <div className={`${styles.padding} col-lg-5`}>
              <div className="text-lg-start text-center">
                <h1 className={`${styles.title} my-3 heading-font`}>Profesyonel Ekip, Kaliteli Hizmet</h1>
                <p>Ekibimizin Eğitimine Önem Veriyoruz.Çünkü taşıdığımız kıymetin farkındayız...</p>
                <div className="d-flex justify-content-lg-start justify-content-center">
                  <button className="btn-anim d-flex align-items-center justify-content-start"><span className="ms-3 fw-bold">HIZMETLERIMIZ</span><FaChevronRight className="ms-4"/></button>
                </div>     
              </div>  
            </div>
            <div className='col-lg-7 d-flex justify-content-center'>
              <div className={`${styles.image} position-relative`}>
                <Image alt="" src="/images/h2_banner_shape02.png" width={400} height={300} className={`${styles.animation_one}`}></Image>
                <Image alt="" src="/images/about_shape02.png" width={105} height={94} className={`${styles.animation_two}`}></Image>
                <Image alt="" src="/images/h2_banner_shape01.png" width={80} height={20} className={`${styles.animation_three}`}></Image>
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
      <section className={`${styles.section_three}`}>
        <div className='container'>
          <div className='row'>
            <div className='col-lg-6 d-flex justify-content-center mb-5'>
              <div className={`${styles.image} position-relative`}>
                <Image alt="" src="/images/overview_img02.jpg" width={228} height={228} className={`${styles.absolute}`}></Image>
                <div className={`${styles.icon}`}><TbFileReport /></div>
                <Image alt="" src="/images/overview_img_shape.png" width={155} height={155} className={`${styles.animation_two}`}></Image>
              </div>
            </div>
            <div className='col-lg-6 pt-5'>
              <span className={`lavender-badge`}>Harika hizmetler</span>
              <h1 className={`${styles.title} my-3 heading-font`}>Özel Çözümler, Sizin İçin Çalışan Uygulama Deneyimi!</h1>
              <p>Firmamızın sunduğu hizmetleri daha kolay ve etkili bir şekilde kullanabilmeniz için müşterilerimize özel olarak tasarlanmış bir uygulamamız bulunmaktadır.</p>
              <p>Uygulamamız, size özel çözümler sunarak işlemlerinizi daha hızlı ve pratik bir şekilde gerçekleştirmenizi sağlar. Hem mobil cihazlarda hem de bilgisayarlar üzerinde sorunsuz çalışan bu uygulama, müşteri deneyiminizi en üst düzeye çıkarmak için geliştirilmiştir.</p>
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
        <section className={`${styles.section_five}`}>
          <div className='container'>
            <div className='row'>
              <div className='col-lg-7 order-1 order-lg-3 d-flex justify-content-lg-end justify-content-center mb-5'>
                <div className={`${styles.image} position-relative`}>
                  <Image alt="" src="/images/about_img02.jpg" width={228} height={91} className={`${styles.absolute}`}></Image>
                  <div className={`${styles.icon}`}><FaBusinessTime /></div>
                  <Image alt="" src="/images/about_shape01.png" width={509} height={410} className={`${styles.animation_one}`}></Image>
                  <Image alt="" src="/images/about_shape02.png" width={105} height={94} className={`${styles.animation_two}`}></Image>
                  <Image alt="" src="/images/about_shape03.png" width={29} height={29} className={`${styles.animation_three}`}></Image>
                </div>
              </div>
              <div className='col-lg-5 order-2'>
                <span className={`lavender-badge`}>Hakkımızda</span>
                <h1 className={`${styles.title} my-3 heading-font`}>İçerik ve İşlevsellik Odaklı Bir Lojistik Firması.</h1>
                <p>Lojistik sektöründe markaları yönlendirmek ve güçlendirmek için tutkuyla birleşmiş yaratıcı profesyonellerden oluşan bir ekibiz.</p>
                <div className="d-flex flex-row spinning align-items-center position-relative mt-4">
                  <div className={`${styles.icon_bg} d-flex align-items-center`}></div>
                  <div className={`${styles.icon} spinning-icon`}>  
                    <FaBusinessTime />
                  </div>
                  <div className={`${styles.icon_text}`}>
                    <div className='ms-3'>
                      <h5>Yaratıcıyız</h5>
                      <p>Lojistik çözümlerinde yaratıcı ve özgün yaklaşımlarla müşteri memnuniyetini ön planda tutuyoruz.</p>
                    </div>
                  </div>
                </div>
                <div className="d-flex flex-row spinning align-items-center position-relative mt-4">
                  <div className={`${styles.icon_bg} d-flex align-items-center`}></div>
                  <div className={`${styles.icon} spinning-icon`}>  
                    <AiOutlineRocket />
                  </div>
                  <div className={`${styles.icon_text}`}>
                    <div className='ms-3'>
                      <h5>İnovatifiz</h5>
                      <p>Lojistik sektöründeki güncel gelişmeleri takip ediyor ve müşterilerimize en yenilikçi çözümleri sunmaya odaklanıyoruz.</p>
                    </div>
                  </div>
                </div>
                <div className="d-flex flex-row spinning align-items-center position-relative mt-4">
                  <div className={`${styles.icon_bg} d-flex align-items-center`}></div>
                  <div className={`${styles.icon} spinning-icon`}>  
                    <LuPhone />
                  </div>
                  <div className={`${styles.icon_text}`}>
                    <div className='ms-3'>
                      <h5>Her Zaman Ulaşılabiliriz</h5>
                      <p>Müşterilerimizin ihtiyaçlarına her zaman cevap verebilmek için 7/24 hizmet sunuyoruz.</p>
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
  );
}
