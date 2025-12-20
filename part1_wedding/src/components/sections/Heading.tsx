import {parseISO, format, getDate} from 'date-fns'
import classNames from 'classnames/bind'
import Section from '@shared/Section'
import styles from './Heading.module.scss'

const cx = classNames.bind(styles)
const DAYS = [
    'Sunday',
    'Monsday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
]

function Heading({ date }: {date: string}) {
    const weddngDate = parseISO(date)
    const weddingDays = DAYS[getDate(weddngDate)]
    return (
      <Section className={cx('container')}>
        <div className={cx('txt-date')}>{format(weddngDate, 'yy.MM.dd')}</div>
        <div className={cx('txt-day')}>{weddingDays}</div>
      </Section>
    )
}

export default Heading