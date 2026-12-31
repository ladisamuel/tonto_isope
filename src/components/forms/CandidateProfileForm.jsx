import ProfileForm from './ProfileForm'
import { candidateFields } from '../../data/formFields'

export default function CandidateProfileForm() {
  return <ProfileForm title="Submit your profile" fields={candidateFields} />
}
