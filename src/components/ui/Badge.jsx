export default function Badge({ children, variant = "gray" }) {
  const classes = {
    green: "badge-green",
    red: "badge-red",
    amber: "badge-amber",
    blue: "badge-blue",
    gray: "badge-gray"
  };
  return <span className={classes[variant] || classes.gray}>{children}</span>;
}
