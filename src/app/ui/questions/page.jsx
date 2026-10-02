import styles from'./page.module.css'
import { QDesk } from './questionDesk';
import { Suspense } from 'react';
import { get } from "@/app/API/api";


export default async function Page() {
  const questions = await get();

  return (
    <div className={styles['q-wrapper']}>
        <Suspense>
          <QDesk questions={questions.data}/>
        </Suspense>
    </div>
  );
}

