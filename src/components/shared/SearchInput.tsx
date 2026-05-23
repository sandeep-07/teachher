import { useEffect, useState } from 'react'
import { Input } from '../ui/Input'
import { useDebounce } from '../../hooks/useDebounce'

interface SearchInputProps {
  placeholder?: string
  onChange: (value: string) => void
  delay?: number
}

export function SearchInput({ placeholder = 'Search...', onChange, delay = 300 }: SearchInputProps) {
  const [value, setValue] = useState('')
  const debounced = useDebounce(value, delay)

  useEffect(() => {
    onChange(debounced)
  }, [debounced, onChange])

  return (
    <Input
      type="search"
      placeholder={placeholder}
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  )
}
