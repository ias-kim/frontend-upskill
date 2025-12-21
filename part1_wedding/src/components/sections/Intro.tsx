import classNames from "classnames/bind";
import Section from "../shared/Section";
import { parseISO, format } from 'date-fns';
import {ko} from 'date-fns/locale';
import styles from './Intro.module.scss';
import Text from "@shared/Text";

const cx = classNames.bind(styles)

interface IntroProps {
    groomName: string
    brideName: string
    date: string
    locationName: string
    message: string
}

function Intro({ groomName, brideName, date, locationName, message }: IntroProps) {
    return (
      <Section className={cx('container')}>
        <div className={cx('wrap-persons')}>
          <span>{groomName}</span>
            <IconHeart className={cx('ico-heart')}/>
          <span>{brideName}</span>
        </div>

        <div className={cx('wrap-location')}>
            <span>{format(parseISO(date), 'yyyy년 M월 d일 eeee', {locale: ko})}</span>
            <span>{locationName}</span>
        </div>
        <IconFlower className={cx('ico-flower')} />
               
        {/* <div dangerouslySetInnerHTML={{  __html: message }}>
        </div> */}
        <Text>{message}</Text>

      </Section>
    )
}

function IconHeart( { className }: { className: string}) {
    return (
        <div className={className}>Heart</div>
    )
}


function IconFlower( {className}: {className?: string} ) {
    return (
        <div className={className}>Flwoer</div>
    )
}
export default Intro