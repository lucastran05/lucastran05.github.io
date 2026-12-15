import PropTypes from 'prop-types'
import { useState } from 'react'
import { skills } from '../data/profile'

const routes = [
  'M320 405l-129 -67h-78L-10 274',
  'M320 421l-180 94H88L0 561',
  'M320 390l200 -104v-43l105 -55',
  'M320 425l136 71h68l116 60',
  'M320 421l208 -108h60l65 -34',
  'M320 414L98 299v-65L-6 180',
  'M320 432l-83 43v40l-98 51',
  'M320 414l207 108v36',
]
const layerOffsets = [37, 0, -37]
const [containers, cloud, pipeline, networking, tools, programming] = skills
const layerSkills = [
  [tools, programming],
  [pipeline, networking],
  [containers, cloud],
]

function tilt(event) {
  if (event.pointerType !== 'mouse') return
  const box = event.currentTarget.getBoundingClientRect()
  const x = (event.clientX - box.left) / box.width - 0.5
  const y = (event.clientY - box.top) / box.height - 0.5
  event.currentTarget.style.setProperty(
    '--tilt',
    'rotateX(' + -y * 13 + 'deg) rotateY(' + x * 17 + 'deg)',
  )
}

function Stack({ vi }) {
  const [open, setOpen] = useState(false)

  return (
    <button
      type="button"
      className={open ? 'model expanded' : 'model'}
      aria-label={vi ? 'Các lớp hạ tầng' : 'Infrastructure layers'}
      aria-pressed={open}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') setOpen(true)
      }}
      onPointerMove={tilt}
      onPointerLeave={(event) => {
        if (event.pointerType !== 'mouse') return
        event.currentTarget.style.removeProperty('--tilt')
        setOpen(false)
      }}
      onClick={(event) => {
        if (event.detail === 0 || event.nativeEvent.pointerType !== 'mouse') {
          setOpen((previous) => !previous)
        }
      }}
      onBlur={() => setOpen(false)}
    >
      <svg viewBox="0 0 640 580" aria-hidden="true">
        <defs>
          {Object.entries({
            lid: ['#48576b', '#222e41', '#111926'],
            front: ['#304055', '#152032', '#0a1120'],
            side: ['#101828', '#1d2b44', '#0a1120'],
            hot: ['#c9faff', '#27adff', '#005aff'],
            glass: ['#77daff', '#007aff', '#073495'],
          }).map(([id, colors]) => (
            <linearGradient
              key={id}
              id={id}
              x2="90%"
              y2={id === 'lid' ? '80%' : '15%'}
            >
              {colors.map((color, i) => (
                <stop key={i} offset={i / 2} stopColor={color} />
              ))}
            </linearGradient>
          ))}
          <pattern id="mesh" width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="4" cy="4" r="1.45" fill="#070709" />
          </pattern>
          <pattern
            id="grid"
            width="90"
            height="47"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 0L90 47M90 0L0 47"
              stroke="#929292"
              opacity=".17"
              strokeWidth=".8"
            />
          </pattern>
          <radialGradient id="fade">
            <stop offset=".45" stopColor="white" />
            <stop offset="1" />
          </radialGradient>
          <mask id="edge">
            <rect width="640" height="580" fill="url(#fade)" />
          </mask>
          <filter id="glow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="10" />
          </filter>
          <path
            id="slab"
            d="M-160 -5L-11 -83Q0 -89 11 -83L160 -5Q170 0 160 6L11 84Q0 90 -11 84L-160 6Q-170 0 -160 -5Z"
          />
          <g id="server" strokeLinejoin="round">
            <use
              href="#slab"
              y="48"
              stroke="#0077ff"
              strokeWidth="8"
              filter="url(#glow)"
            />
            <use
              href="#slab"
              y="47"
              fill="#007aff"
              stroke="#76daff"
              strokeWidth="2"
            />
            <path
              d="M-165 0v39q0 5 8 9l146 76q11 6 22 0l146 -76q8 -4 8 -9V0"
              fill="url(#side)"
              stroke="#415675"
            />
            <path
              d="M-165 0v39q0 5 8 9l146 76q6 3 11 3V80"
              fill="url(#front)"
            />
            <use
              href="#slab"
              fill="url(#lid)"
              stroke="#5d7796"
              strokeWidth="1.4"
            />
            <use
              href="#slab"
              transform="scale(.91)"
              fill="none"
              stroke="#111"
            />
            <use
              href="#slab"
              transform="scale(.85)"
              fill="url(#mesh)"
              opacity=".7"
            />
            <g transform="translate(-151 18) skewY(27.5)">
              <rect
                width="87"
                height="21"
                rx="3"
                fill="#09090a"
                stroke="#48484c"
              />
              {Array.from({ length: 14 }, (_, i) => (
                <rect
                  key={i}
                  x={5 + i * 5.7}
                  y="3"
                  width="2"
                  height="15"
                  fill="#333338"
                />
              ))}
              {[99, 110, 121].map((x) => (
                <circle
                  className="led"
                  key={x}
                  cx={x}
                  cy="11"
                  r="2.8"
                  fill="#3fafff"
                  style={{ animationDelay: x / 9 + 's' }}
                />
              ))}
            </g>
            <g transform="translate(19 94) skewY(-27.5)">
              <rect width="129" height="22" rx="3" fill="url(#mesh)" />
              {[0, 1, 2, 3].map((i) => (
                <rect
                  key={i}
                  x={i * 9}
                  width="5"
                  y="3"
                  height="15"
                  fill="#39abff"
                  opacity={1 - i * 0.24}
                />
              ))}
            </g>
          </g>
        </defs>
        <g mask="url(#edge)">
          <rect width="640" height="580" fill="url(#grid)" />
          {routes.map((d, i) => (
            <g key={d}>
              <path d={d} stroke="#236bc1" strokeWidth="1.4" fill="none" />
              <path
                d={d}
                className="flow"
                style={{ animationDelay: -i * 0.64 + 's' }}
                stroke="#79dfff"
                strokeWidth="3"
                fill="none"
              />
            </g>
          ))}
        </g>
        {[
          [113, 338],
          [140, 515],
          [520, 243],
          [524, 496],
          [528, 313],
          [98, 234],
          [237, 515],
        ].map(([x, y]) => (
          <g key={x}>
            <circle cx={x} cy={y} r="9" fill="#006fff" filter="url(#glow)" />
            <circle cx={x} cy={y} r="3" fill="#4acaff" />
          </g>
        ))}
        {layerOffsets.map((offset, i) => (
          <g
            key={offset}
            className="plate"
            style={{ '--dy': offset + 'px' }}
          >
            <use href="#server" x="320" y={360 - i * 66} />
            {layerSkills[i].map((skill, side) =>
              skill && (
                <g
                  key={skill[0]}
                  className="skill-label"
                  transform={`translate(${side ? 461 : 179} ${399 - i * 66})`}
                >
                  <path
                    d="M0 0l28 -53h139"
                    transform={side ? undefined : 'scale(-1 1)'}
                    stroke="#53b9ff"
                    strokeWidth="1.5"
                    fill="none"
                  />
                  <circle r="3" fill="#73cfff" />
                  <text x={side ? 97 : -97} y="-64" textAnchor="middle">
                    {skill[0]}
                  </text>
                </g>
              ),
            )}
          </g>
        ))}
        <g className="cube">
          <ellipse
            cx="320"
            cy="229"
            rx="75"
            ry="34"
            fill="#007bff"
            filter="url(#glow)"
            opacity=".65"
          />
          <g
            transform="translate(320 126)"
            stroke="#66d1ff"
            strokeWidth="1.6"
            strokeLinejoin="round"
          >
            <path
              d="M-81 0L0 -43L81 0V89L0 132L-81 89Z"
              fill="#007aff"
              filter="url(#glow)"
              opacity=".62"
            />
            <path
              d="M-81 0L0 43L81 0V89L0 132L-81 89Z"
              fill="url(#glass)"
              fillOpacity=".48"
            />
            <path
              d="M-81 89L0 46L81 89M0 46V-43"
              fill="none"
              strokeDasharray="4 5"
            />
            <path
              d="M-81 0L0 -43L81 0L0 43Z"
              fill="#2294ff"
              fillOpacity=".58"
            />
            <g transform="translate(0 22) scale(.5)">
              <path
                d="M-81 0L0 43L81 0V89L0 132L-81 89Z"
                fill="url(#hot)"
                stroke="#adfaff"
              />
              <path d="M-81 0L0 -43L81 0L0 43Z" fill="#9eefff" />
            </g>
            <path d="M0 43V132L81 89V0Z" fill="#005aff" fillOpacity=".35" />
            <path
              d="M-81 0L0 43L81 0M0 43V132"
              fill="none"
              stroke="#c1f6ff"
              strokeWidth="2.4"
            />
          </g>
        </g>
      </svg>
    </button>
  )
}

Stack.propTypes = { vi: PropTypes.bool.isRequired }
export default Stack
