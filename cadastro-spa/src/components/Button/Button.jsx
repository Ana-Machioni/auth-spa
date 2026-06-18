import styles from './Button.module.css'
import Swal from 'sweetalert2'

function Button({texto = '',  onClick, type= 'button',}) {
return(
    <button type={type} className={styles.customButton} onClick={onClick}>
        {texto}
    </button>
)
}

export default Button