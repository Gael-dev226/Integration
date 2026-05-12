import CrudPage from '../../components/CrudPage';
import { crudConfigs } from '../crudConfigs';

export default function Decisions() {
    return <CrudPage {...crudConfigs.decisions} />;
}
