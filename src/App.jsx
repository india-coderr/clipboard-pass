import { useCallback, useRef, useState } from 'react'

function generatePasscode(length, numberAllowed, charAllowed) {
  let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
  if (numberAllowed) str += '0123456789'
  if (charAllowed) str += '!@#$%^&*()_+'

  let pass = ''
  for (let i = 0; i < length; i++) {
    pass += str.charAt(Math.floor(Math.random() * str.length))
  }
  return pass
}

function App() {
  const [length, setLength] = useState(12)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState(() =>
    generatePasscode(12, false, false),
  )
  const [copied, setCopied] = useState(false)

  const passwordRef = useRef(null)

  const updatePasscode = useCallback(
    (nextLength = length, nextNumbers = numberAllowed, nextChars = charAllowed) => {
      setPassword(generatePasscode(nextLength, nextNumbers, nextChars))
      setCopied(false)
    },
    [length, numberAllowed, charAllowed],
  )

  const copyPasscode = useCallback(() => {
    passwordRef.current?.select()
    passwordRef.current?.setSelectionRange(0, 999)
    window.navigator.clipboard.writeText(password)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }, [password])

  const handleLengthChange = (e) => {
    const nextLength = Number(e.target.value)
    setLength(nextLength)
    updatePasscode(nextLength, numberAllowed, charAllowed)
  }

  const handleNumbersToggle = () => {
    const nextNumbers = !numberAllowed
    setNumberAllowed(nextNumbers)
    updatePasscode(length, nextNumbers, charAllowed)
  }

  const handleCharsToggle = () => {
    const nextChars = !charAllowed
    setCharAllowed(nextChars)
    updatePasscode(length, numberAllowed, nextChars)
  }

  return (
    <main className="min-h-screen w-full bg-white flex items-center justify-center p-6 sm:p-10">
      <div className="w-full max-w-2xl rounded-2xl bg-white border border-gray-200 shadow-lg p-8 sm:p-12">
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 text-center mb-8">
          Passcode Generator
        </h1>

        <div className="flex items-stretch rounded-xl overflow-hidden border border-gray-300 bg-gray-50 focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-600/20 mb-8">
          <input
            type="text"
            value={password}
            ref={passwordRef}
            className="w-full bg-transparent text-gray-900 font-mono text-xl sm:text-2xl py-4 px-5 outline-none"
            placeholder="Generate Passcode"
            readOnly
          />
          <button
            type="button"
            onClick={() => updatePasscode()}
            title="Regenerate passcode"
            className="px-4 text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors text-xl cursor-pointer border-l border-gray-200"
          >
            ↻
          </button>
          <button
            type="button"
            onClick={copyPasscode}
            className={`px-7 py-4 text-base sm:text-lg font-semibold text-white shrink-0 transition-colors cursor-pointer ${
              copied
                ? 'bg-emerald-600 hover:bg-emerald-700'
                : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>

        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between mb-3">
              <label
                htmlFor="lengthRange"
                className="text-lg sm:text-xl font-medium text-gray-800"
              >
                Length: <span className="font-mono font-bold text-blue-600">{length}</span>
              </label>
            </div>
            <input
              id="lengthRange"
              type="range"
              min={6}
              max={100}
              value={length}
              onChange={handleLengthChange}
              className="w-full h-2.5 bg-gray-200 rounded-lg accent-blue-600 cursor-pointer"
            />
          </div>

          <div className="flex flex-wrap items-center gap-6 sm:gap-10 pt-2">
            <label
              htmlFor="numberInput"
              className="flex items-center gap-3 text-lg font-medium text-gray-800 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={numberAllowed}
                id="numberInput"
                onChange={handleNumbersToggle}
                className="w-5 h-5 accent-blue-600 cursor-pointer"
              />
              Numbers
            </label>

            <label
              htmlFor="charInput"
              className="flex items-center gap-3 text-lg font-medium text-gray-800 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={charAllowed}
                id="charInput"
                onChange={handleCharsToggle}
                className="w-5 h-5 accent-blue-600 cursor-pointer"
              />
              Characters
            </label>
          </div>
        </div>
      </div>
    </main>
  )
}

export default App
