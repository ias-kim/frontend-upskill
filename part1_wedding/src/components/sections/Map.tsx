import { Location } from "@/models/wedding";
import classNames from "classnames/bind";
import { useEffect, useRef } from "react";
import Section from "../shared/Section";
import styles from './Map.module.scss';

declare global {
    interface Window {
        kakao: any
    }
}

const cx = classNames.bind(styles)

function Map({ location }: { location: Location }) {
  const mapContainer = useRef(null)
  useEffect(() => {
    const script = document.createElement('script')
    script.src = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${process.env.REACT_APP_KAKAO_APP_KEY}&autoload=false`
    script.async = true // 비동기 활성화

    document.head.appendChild(script)
    // 로드가 될 때 실행하겠다!
    script.onload = () => {
      window.kakao.maps.load(() => {
        // 위도와 경도 세팅
        const position = new window.kakao.maps.LatLng(
          location.lat,
          location.lng,
        )

        const options = {
          center: position,
          level: 3,
        }

        const market = new window.kakao.maps.Maker({
          position,
        })
        const map = new window.kakao.maps.Map(mapContainer.current, options)
        market.setMap(map)
      })
    }
  }, [location])
  return (
    <Section
      title={
        <div className={cx('wrap-header')}>
          <span className={cx('txt-title')}>오시는 길</span>
          <span className={cx('txt-subtitle')}>{location.name}</span>
          <span className={cx('txt-subtitle')}>{location.address}</span>
        </div>
      }
    >
      <div className={cx('wrap-map')}>
        <div className={cx('map')} ref={mapContainer}></div>
        <a
          className={cx('btn-find-way')}
          href={location.link}
          target="_blank"
          rel="noreferrer"
        >
          길찾기
        </a>
      </div>
      <div>
        <WayToCome label="버스" list={location.waytocome.bus} />
        <WayToCome label="지하철" list={location.waytocome.metro} />
      </div>
    </Section>
  )
}

function WayToCome({ label, list}: { label: React.ReactNode, list: string[]}) {
    return (
        <div className={cx('wrap-waytocome')}>
            <div className={cx('txt-label')}>{label}</div>
            <div>
                {list.map((waytocome) => (
                    <li>{waytocome}</li>
                    ))}
            </div>
        </div>
    )
}
export default Map