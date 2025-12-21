import classNames from 'classnames/bind';
import styles from './Acordion.module.scss';
import { PropsWithChildren, useState } from 'react'
const cx = classNames.bind(styles)
// <Accordion label="신랑축">컨텐츠 <Accordion>

interface AccordionProps {
    label: string;
}
function Accordion({ label, children }: PropsWithChildren<AccordionProps>) {
    const [expanded, setExpanded] = useState(false)
    
    const handleToggle = () => {
        setExpanded((prev) => !prev)
    }

  return (
    <div className={cx(['wrap-accordian', expanded ? 'open' : ''])}>
        <div className={cx('wrap-header')} onClick={handleToggle}>
            <span>{label}</span>
            <IconArrowDown className={cx('icon-arrow-down')} />
        </div>
        <div className={cx('wrap-content')}>{children}</div>
    </div>
  )
}

function IconArrowDown({ className }: { className: string }) {
    return <div className={className}>화살표</div>
}

export default Accordion