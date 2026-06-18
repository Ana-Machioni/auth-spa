import Button from '../Button/Button';
import styles from './FormularioLogin.module.css';
import Swal from 'sweetalert2';

function FormularioLogin() {

    const handleSubmit = (event) => {
        event.preventDefault();

        Swal.fire({
            title: 'Sucesso!',
            text: 'Dados de cadastro enviados!',
            icon: 'success',
            confirmButtonText: '',
            confirmButtonColor: slasla
        });
    };


    return (

        <form className={styles.formGroup} onSubmit={handleSubmit}>

        </form>
    );

}
export default FormularioLogin