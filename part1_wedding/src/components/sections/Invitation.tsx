import styles from './Invitation.module.scss'
import classNames from 'classnames/bind'
import Section from '../shared/Section'
import Text from '../shared/Text'

const cx = classNames.bind(styles)

function Invitation({ message }: { message: string }) {
  return (
    <Section className={cx('container')}>
      <IconPost className={cx('ico-flower')} />
      <Text>{message}</Text>
    </Section>
  )
}

function IconPost({className}: { className: string}) {
    return (
        <div className={cx('container')}>inco post</div>
    )
}

export default Invitation