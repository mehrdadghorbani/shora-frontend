import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Save, Trash2 } from 'lucide-react'
import { AppShell } from '../../components/AppShell'
import { PageHeader } from '../../components/PageHeader'
import { FormErrorBanner } from '../../components/FormErrorBanner'
import { FormField } from '../../components/FormField'
import { fieldInputClass } from '../../components/formFieldStyles'
import { SoftButton } from '../../components/SoftButton'
import {
  createUserGroup,
  deleteUserGroup,
  fetchUserGroups,
  updateUserGroup,
} from '../../api/data'
import { useFetch } from '../../hooks/useFetch'
import { useFormErrors } from '../../hooks/useFormErrors'
import { SkeletonFormFields } from '../../components/skeleton'

export function UserGroupFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = Boolean(id)
  const groupId = isEdit ? Number(id) : null

  const { data: groupsData, loading } = useFetch(
    () => (isEdit ? fetchUserGroups().then((r) => r.data) : Promise.resolve([])),
    [id],
  )
  const groups = groupsData ?? []
  const group = isEdit ? groups.find((g) => g.id === groupId) : null

  const [name, setName] = useState('')
  const [notes, setNotes] = useState('')
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const { formError, hasFieldErrors, clearErrors, clearFieldError, handleSubmitError, getError } =
    useFormErrors({
      fieldOrder: ['name', 'notes'],
    })

  useEffect(() => {
    if (!group) return
    setName(group.name)
    setNotes(group.notes ?? '')
  }, [group])

  const payload = () => ({
    name: name.trim(),
    notes: notes.trim() || null,
  })

  const save = async () => {
    clearErrors()
    setSaving(true)
    try {
      if (isEdit && groupId) {
        await updateUserGroup(groupId, payload())
      } else {
        await createUserGroup(payload())
      }
      navigate('/council/user-groups')
    } catch (e) {
      handleSubmitError(e, 'ذخیره گروه ناموفق بود.')
    } finally {
      setSaving(false)
    }
  }

  const remove = async () => {
    if (!groupId || !confirm('این گروه حذف شود؟ اعضا از گروه خارج می‌شوند.')) return
    setDeleting(true)
    try {
      await deleteUserGroup(groupId)
      navigate('/council/user-groups')
    } catch (e) {
      handleSubmitError(e, 'حذف گروه ناموفق بود.')
    } finally {
      setDeleting(false)
    }
  }

  if (isEdit && loading) {
    return (
      <AppShell>
        <PageHeader title="ویرایش گروه" backTo="/council/user-groups" />
        <div className="px-4 py-6">
          <SkeletonFormFields rows={2} />
        </div>
      </AppShell>
    )
  }

  if (isEdit && !loading && !group) {
    return (
      <AppShell>
        <PageHeader title="ویرایش گروه" backTo="/council/user-groups" />
        <p className="p-4 text-center text-text-muted">گروه یافت نشد</p>
      </AppShell>
    )
  }

  return (
    <AppShell>
      <PageHeader
        title={isEdit ? 'ویرایش گروه' : 'افزودن گروه'}
        backTo="/council/user-groups"
      />

      <div className="space-y-5 px-4 py-6">
        <FormErrorBanner message={formError} show={!hasFieldErrors} />

        <FormField label="نام گروه" fieldKey="name" required error={getError('name')}>
          <input
            className={fieldInputClass(getError('name'))}
            value={name}
            onChange={(e) => {
              clearFieldError('name')
              setName(e.target.value)
            }}
            placeholder="مثلاً ساختمان شمالی"
          />
        </FormField>

        <FormField label="یادداشت (اختیاری)" fieldKey="notes" error={getError('notes')}>
          <textarea
            className={`${fieldInputClass(getError('notes'))} min-h-20 py-3`}
            value={notes}
            onChange={(e) => {
              clearFieldError('notes')
              setNotes(e.target.value)
            }}
          />
        </FormField>

        {!isEdit && (
          <p className="text-sm text-text-muted">
            پس از ایجاد گروه، از بخش «اعضا» خانوارها و تاریخ شروع فعالیت هر عضو را مشخص کنید.
          </p>
        )}

        <SoftButton disabled={saving} onClick={save}>
          <Save className="h-5 w-5" />
          ذخیره
        </SoftButton>

        {isEdit && (
          <button
            type="button"
            disabled={deleting}
            onClick={remove}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-danger py-3 text-sm text-danger"
          >
            <Trash2 className="h-4 w-4" />
            حذف گروه
          </button>
        )}
      </div>
    </AppShell>
  )
}
