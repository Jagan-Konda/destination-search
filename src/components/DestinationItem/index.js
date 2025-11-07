import './index.css'

const DestinationItem = props => {
  const {listItem} = props
  const {name, imgUrl} = listItem
  return (
    <li className="list-item-container">
      <img className="image" src={imgUrl} alt={name} />
      <p className="description">{name}</p>
    </li>
  )
}

export default DestinationItem
