import classNames from 'classnames/bind'
import Section from '@shared/Section'
import styles from './Video.module.scss'

const cx = classNames.bind(styles)

function Video() {
    return (
      <Section className={cx('container')}>
        <video autoPlay={true} muted={true} loop={true} poster='/assets/poster.jpg'>
          <source src="/media/cc0-videos/flower.mp4" type="video/mp4"></source>
        </video>
      </Section>
    )
}

export default Video