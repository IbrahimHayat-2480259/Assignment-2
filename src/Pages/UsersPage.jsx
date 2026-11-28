
import { useState, useEffect } from 'react'
import { getUsers } from '../services/userService'
import UserCard from '../components/UserCard'

function UsersPage() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {

    async function loadUsers() {
      try {
        setLoading(true)
        setError('')

        const data = await getUsers()

        setUsers(data.users)

      } catch (err) {
        setError(err.message)

      } finally {
        setLoading(false)
      }
    }

    loadUsers()

  }, [])

  if (loading) {
    return <h3>Loading users...</h3>
  }

  if (error) {
    return <h3>{error}</h3>
  }

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">User Directory</h1>

      <div className="row">
        {users.map((user) => (
          <div className="col-md-4 mb-3" key={user.id}>
            <UserCard name={user.firstName} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default UsersPage
