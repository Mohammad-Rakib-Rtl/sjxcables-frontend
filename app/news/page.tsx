import {NewsPage} from '@/components/common/simple-pages';import {getContent} from '@/services/data';export default function Page(){return <NewsPage items={getContent().news}/>}
