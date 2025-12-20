import styles from './FullScreenMessage.module.scss'
import classNames from 'classnames/bind'
import { FaHeart, FaExclamationTriangle } from 'react-icons/fa6' // 에러용 아이콘 추가

const cx = classNames.bind(styles)

interface FullScreenMessageProps {
  type: 'loading' | 'error'
}

function FullScreenMessage({ type }: FullScreenMessageProps) {
  // loading이면 Heart, 아니면 ErrorMessage 컴포넌트 렌더링
  return (
    <div className={cx('container')}>
      {type === 'loading' ? <Heart /> : <ErrorMessage />}
    </div>
  )
}

function Heart() {
  // 로딩이니까 하트가 뛰는 느낌을 주기 위해 클래스 추가 (선택사항)
  return <FaHeart className={cx('heart')} color="#eb4d4b" size={60} />
}

function ErrorMessage() {
  return (
    <div className={cx('error')}>
      <FaExclamationTriangle color="#f0932b" size={50} />
      <div className={cx('text')}>
        에러가 발생했습니다.
        <br />
        잠시 후 다시 시도해주세요.
      </div>
    </div>
  )
}

export default FullScreenMessage
