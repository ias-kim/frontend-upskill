import { Wedding } from '@/models/wedding'
import { useEffect, useRef, useState } from 'react'
import { useModalContext } from '../../contexts/ModalContext'

function AttendCountModal({ wedding }: {wedding: Wedding}) {
    const {open, close} = useModalContext()

    const $input = useRef<HTMLInputElement>(null)

    const haveSeenModal = localStorage.getItem('@have-seen-modal')
    
    useEffect(() => {
        // 본적 있음
        if (haveSeenModal === 'true') {
            return
        }
        // 본적 없음
        open({
          title: `현재 참석자 ${wedding.attendCount}명`,
          body: (
            <div>
              <input
              ref={$input}
              placeholder="참석 가능 인원을 추가해주세요" 
              style={{ width: '100%'}}
              type="number"
              />
            </div>
          ),
          onLeftButtonClick: () => {
            localStorage.setItem('@have-seen-modal', 'true')
            close()
          },
          onRightButtonClick: async () => {
            if ($input.current == null) {
                return
            }
            await fetch('http://localhost:8888/wedding', {
                method: 'PUT',
                body: JSON.stringify({
                    ...wedding,
                    attendedCount: wedding.attendCount + Number($input.current.value),
                }),
                headers: {
                    'Content-Type': 'application/json'
                }
            })
            localStorage.setItem('@have-seen-modal', 'true')
            close()
          },
        })

    }, []) // eslint-disalbe-line
    return null
}

export default AttendCountModal