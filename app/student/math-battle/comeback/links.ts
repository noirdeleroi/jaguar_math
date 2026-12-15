export const comebackPath = "/student/math-battle/comeback";
export function comebackHref(match:string,round:number,group?:string) {
  const params = new URLSearchParams({match,round:String(round)});
  if (group) params.set("group",group);
  return comebackPath+"?"+params;
}
