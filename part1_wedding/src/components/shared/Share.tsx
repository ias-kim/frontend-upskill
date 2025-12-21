import classNames from "classnames/bind";
import { useEffect } from "react";
import Section from "./Section";
import styles from './Share.module.scss';
import { parseISO, format } from 'date-fns';
import { ko } from 'date-fns/locale';
import { CopyToClipboard } from 'react-copy-to-clipboard'

const cx = classNames.bind(styles)

declare global {
  interface Window {
    kakao: any
  }
}

interface ShareProps {
  groomName: string
  brideName: string
  date: string
}

function Share({ groomName, brideName, date }: ShareProps) {
  useEffect(() => {
    const script = document.createElement('script')
    script.src = 'https://t1.kakaocdn.net/kakao_js_sdk/2.7.7/kakao.min.js'
    script.async = true

    document.head.appendChild(script)

    script.onload = () => {
      if (!window.kakao.isInitialized()) {
        window.kakao.init(process.env.REACT_APP_KAKAO_APP_KEY)
      }
    }
  }, [])

  const handleShareKakao = () => {
    window.kakao.Share.sendDefault({
      objectType: 'feed',
      content: {
        title: `${groomName} 하트 ${brideName} 결혼합니다,`,
        describtion: `${format(parseISO(date), 'M월 d일 eeee aaa h시', {
          locale: ko,
        })}`,
        imageUrl:
          'https://marketplace.canva.com/EAFzEswjL8o/2/0/1600w/canva-%EB%B2%A0%EC%9D%B4%EC%A7%80-%EC%97%90%EC%8A%A4%ED%85%8C%ED%8B%B1-%EC%8B%A0%EB%9E%91%EC%8B%A0%EB%B6%80-%EC%9D%BC%EB%9F%AC%EC%8A%A4%ED%8A%B8-%EA%B2%B0%ED%98%BC-%EC%B4%88%EB%8C%80-instagram-%EA%B2%8C%EC%8B%9C%EB%AC%BC-PPvjRCR4frA.jpg',
        link: {
          mobileWebUrl: window.location.origin,
          webUrl: window.location.origin,
        },
      },
      buttons: [
        {
          title: '청접장 보기',
          link: {
            mobileWebUrl: window.location.origin,
            webUrl: window.location.origin,
          },
        },
      ],
    })
  }
  return (
    <Section title="공유하기">
      <div className={cx('wrap-share')}>
        <button onClick={handleShareKakao}>
          <IconKaKao />
        </button>
        <CopyToClipboard text={window.location.origin} onCopy={() => {
            window.alert('복사가 완료되었습니다.')
        }}>
          <button>
            <IconClipboard />
          </button>
        </CopyToClipboard>
      </div>
    </Section>
  )
}

function IconKaKao() {
  return <div>카카오 아이콘</div>
}
function IconClipboard() {
    return <div>클립보드 아이콘</div>
}

export default Share