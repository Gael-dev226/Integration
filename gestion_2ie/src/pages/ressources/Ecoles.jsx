import CrudPage from '../../components/CrudPage';
import { crudConfigs } from '../crudConfigs';

export default function Ecoles() {
    return <CrudPage {...crudConfigs.ecoles} />;
}
