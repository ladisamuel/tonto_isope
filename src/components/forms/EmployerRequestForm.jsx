import ProfileForm from './ProfileForm'
import { employerFields } from '../../data/formFields'

export default function EmployerRequestForm() {
  return <ProfileForm title="Request manpower" fields={employerFields} />
}
