from pathlib import Path
p=Path('src/Segment7.tsx')
s=p.read_text(encoding='utf8').replace('import React',"""import {OptionSelectCard} from '../components/ui-kit/OptionSelectCard';
import React""").replace('// UI-FlowBg','// UI-OptionSelectCard, UI-FlowBg')
s=s[:s.index(" if(id==='schedule')")]+""" if(id==='schedule')return <OptionSelectCard title="定时任务" options={['手动试跑','检查结果','设定时间']} selectedIndex={0} selectAt={72} detail="先手动跑通 再设时间"/>;
"""+s[s.index(" if(id==='edit'"):]
s=s.replace('node:center(<StitchPlate','node:center(id===\'tools\'?words(String(body),String(hi),94,false):<StitchPlate')
s=s.replace('<TopTitle {...{english,title,highlight}} animate={false}/>','{id!==\'schedule\'&&<TopTitle {...{english,title,highlight}} animate={false}/>}')
p.write_text(s,encoding='utf8')
