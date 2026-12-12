import React, { FormEvent, useEffect, useState } from 'react'
import { Box, Button, Flex, Heading, Input, Text, Textarea } from '@chakra-ui/react'
import { PageWrapper } from './utils'
import { Entry, Section, useEntries } from '../utils/portfolioData'

type Access = 'loading' | 'guest' | 'denied' | 'admin' | 'error'

interface EditorProps {
  section: Section
  dirty: boolean
  setDirty: (value: boolean) => void
  busy: boolean
  setBusy: (value: boolean) => void
}

function Editor({ section, dirty, setDirty, busy, setBusy }: EditorProps) {
  const { entries, setEntries, status } = useEntries(section)
  const [selected, select] = useState('')
  const [message, setMessage] = useState('')
  const entry = entries.find(item => item._id === selected)
  const isProject = section === 'projects'

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const value = (key: string) => String(form.get(key) || '').trim()
    const lines = (key: string) => value(key).split(/\r?\n/).map(line => line.trim()).filter(Boolean)
    const fields = isProject ? {
      start: value('start'), end: value('end'), description: lines('description'),
      skills: lines('skills'), sourceUrl: value('sourceUrl'), demoUrl: value('demoUrl'),
      imageUrl: value('imageUrl'),
    } : { items: lines('items') }
    setBusy(true)
    setMessage('')
    try {
      const response = await fetch('/api/admin/' + section + (entry ? '/' + entry._id : ''), {
        method: entry ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, name: value('name'), updatedAt: entry?.updatedAt ?? null }),
      })
      if (response.status === 401 || response.status === 403) throw new Error('Sign in again to save.')
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Could not save changes.')
      const saved: Entry = data
      setEntries(list => entry ? list.map(item => item._id === entry._id ? saved : item) : [...list, saved])
      select(saved._id)
      setDirty(false)
      setMessage('Saved. Your changes are public.')
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not save changes.')
    } finally {
      setBusy(false)
    }
  }

  const field = (key: keyof Entry, label: string, type = 'text', required = false) => {
    const original = entry?.[key] ?? ''
    const text = Array.isArray(original) ? original.join('\n') : original
    return <label>
      <Text as='span' display='block' mb={1}>{label}</Text>
      {type === 'lines'
        ? <Textarea name={key} defaultValue={text} rows={4} />
        : <Input name={key} type={type} required={required}
            defaultValue={type === 'date' ? text.slice(0, 10) : text} />}
    </label>
  }

  if (status) return <p role='status'>{status}</p>
  return <Box maxW='2xl' mt={5}>
    <label>Choose an entry
      <select value={selected} disabled={busy} onChange={event => {
        if (dirty && !window.confirm('Discard unsaved changes?')) return
        select(event.target.value)
        setDirty(false)
        setMessage('')
      }} style={{ display: 'block', width: '100%', padding: 10, colorScheme: 'dark' }}>
        <option value=''>Add a new {isProject ? 'project' : 'category'}</option>
        {entries.map(item => <option key={item._id} value={item._id}>{item.name}</option>)}
      </select>
    </label>
    <form key={selected} onSubmit={submit} onChange={() => setDirty(true)}>
      <fieldset disabled={busy}>
        <Flex direction='column' gap={4} mt={6}>
          {field('name', 'Name', 'text', true)}
          {isProject ? <>
            <Flex gap={4} wrap='wrap'>
              {field('start', 'Start date', 'date', true)}
              {field('end', 'End date (optional)', 'date')}
            </Flex>
            {field('description', 'Description (one point per line)', 'lines')}
            {field('skills', 'Skills (one per line)', 'lines')}
            {field('sourceUrl', 'Source link', 'url')}
            {field('demoUrl', 'Demo link', 'url')}
            {field('imageUrl', 'Image link', 'url')}
          </> : field('items', 'Items (one per line)', 'lines')}
          <Button type='submit' bg='brand.500' color='white' alignSelf='start' disabled={!dirty || busy}>
            {busy ? 'Saving…' : 'Save to site'}
          </Button>
        </Flex>
      </fieldset>
    </form>
    <Text role='status' mt={3}>{message}</Text>
  </Box>
}

export default function Admin() {
  const [dirty, setDirty] = useState(false)
  const [busy, setBusy] = useState(false)
  const [access, setAccess] = useState<Access>('loading')
  const [section, setSection] = useState<Section>('projects')
  useEffect(() => {
    fetch('/.auth/me', { cache: 'no-store' }).then(async response => {
      if (!response.ok) throw new Error()
      const { clientPrincipal } = await response.json()
      setAccess(!clientPrincipal ? 'guest' : clientPrincipal.userRoles.includes('admin') ? 'admin' : 'denied')
    }).catch(() => setAccess('error'))
  }, [])
  return <PageWrapper>
    <Heading size='3xl' mb={6}>Portfolio admin</Heading>
    {access === 'loading' && <p>Checking access…</p>}
    {access === 'error' && <p>Could not check access. Refresh to retry.</p>}
    {access === 'guest' && <a href='/.auth/login/github?post_login_redirect_uri=/admin'>Sign in with GitHub</a>}
    {access === 'denied' && <p>This account needs the admin role. <a href='/.auth/logout'>Sign out</a></p>}
    {access === 'admin' && <>
      <Flex gap={3}>
        {(['projects', 'about'] as const).map(key => <Button key={key} aria-pressed={section === key}
          color='white' bg={section === key ? 'brand.600' : 'transparent'} borderColor='whiteAlpha.400' variant='outline' disabled={busy} onClick={() => {
            if (key === section || (dirty && !window.confirm('Discard unsaved changes?'))) return
            setDirty(false)
            setSection(key)
          }}>
          {key === 'projects' ? 'Projects' : 'About'}
        </Button>)}
      </Flex>
      <Editor key={section} section={section} dirty={dirty} setDirty={setDirty} busy={busy} setBusy={setBusy} />
    </>}
  </PageWrapper>
}
