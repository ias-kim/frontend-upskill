import { Swiper, SwiperSlide } from 'swiper/react'
import classNames from "classnames/bind";
import 'swiper/css'
import './swiper/css'
import styles from '../ImageViewer/ImageViewer.module.scss'
import Dimmed from '../shared/Dimmed';

const cx = classNames.bind(styles)

function ImageViewer({
  images,
  open = false,
  selectedIdx,
  onClose
}: {
  images: string[]
  open: boolean
  selectedIdx: number
  onClose: () => void
}) {
  if (open === false) {
    return null
  }
  return (
    <Dimmed>
        <CloseButton className={cx('icon-close')} onClose={onClose} />
        <Swiper
          spaceBetween={20}
          slidesPerView={1}
          loop={true}
          initialSlide={selectedIdx}
        >
          {images.map((src, idx) => {
            return (
              <SwiperSlide key={idx}>
                <img src={src} alt="이미지 뷰어" />
              </SwiperSlide>
            )
          })}
        </Swiper>
    </Dimmed>
  )
}

function CloseButton({
  onClose,
  className,
}: {
  onClose: () => void
  className: string
}) {
  return <svg></svg>
} 
export default ImageViewer