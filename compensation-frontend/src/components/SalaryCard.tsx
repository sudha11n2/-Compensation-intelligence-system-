interface Props {
  title: string;
  value: string;
}

const SalaryCard = ({ title, value }: Props) => {
  return (
    <div className="bg-slate-800 p-6 rounded-2xl">
      <h2>{title}</h2>
      <p className="text-3xl text-cyan-400">{value}</p>
    </div>
  );
};

export default SalaryCard;